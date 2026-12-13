import { useMemo, useState } from 'react';
import feirasData from '../data/feiras.json';
import type { DiaSemana, Feira, TipoFeira } from '../types/feira';
import { calcularDistanciaMetros, type PontoReferencia } from '../utils/geo';

export function useFeirasFiltradas(pontoReferencia: PontoReferencia | null) {
  const hoje = new Date().getDay() as DiaSemana;

  const [diaSelecionado, setDiaSelecionado] = useState<DiaSemana | 'todos'>(hoje);
  const [tipoSelecionado, setTipoSelecionado] = useState<TipoFeira | 'todos'>('todos');
  const [raioMetros, setRaioMetros] = useState<number>(3000);

  const feirasComDistancia = useMemo(() => {
    const filtradas = (feirasData as Feira[])
      .filter((feira) => {
        const bateDia = diaSelecionado === 'todos' || feira.diaSemana === diaSelecionado;
        if (!bateDia) return false;

        const bateTipo = tipoSelecionado === 'todos' || feira.tipo === tipoSelecionado;
        if (!bateTipo) return false;

        return true;
      })
      .map((feira) => ({
        feira,
        distancia: pontoReferencia
          ? calcularDistanciaMetros(
              pontoReferencia.lat,
              pontoReferencia.lng,
              feira.lat,
              feira.lng
            )
          : null,
      }))
      .filter(({ distancia }) => distancia === null || distancia <= raioMetros);

    if (pontoReferencia) {
      filtradas.sort((a, b) => (a.distancia ?? 0) - (b.distancia ?? 0));
    }

    return filtradas;
  }, [diaSelecionado, tipoSelecionado, pontoReferencia, raioMetros]);

  const feirasFiltradas = useMemo(
    () => feirasComDistancia.map((item) => item.feira),
    [feirasComDistancia]
  );

  function alternarTipo(tipo: TipoFeira) {
    setTipoSelecionado((atual) => (atual === tipo ? 'todos' : tipo));
  }

  return {
    hoje,
    diaSelecionado,
    setDiaSelecionado,
    tipoSelecionado,
    alternarTipo,
    raioMetros,
    setRaioMetros,
    feirasComDistancia,
    feirasFiltradas,
  };
}