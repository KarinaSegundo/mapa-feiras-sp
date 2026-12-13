import { useState, type FormEvent } from 'react';
import { buscarEnderecoSP, type PontoReferencia } from '../utils/geo';

export function useLocalizacao() {
  const [pontoReferencia, setPontoReferencia] = useState<PontoReferencia | null>(null);
  const [mostrarPrompt, setMostrarPrompt] = useState(true);
  const [carregandoGeo, setCarregandoGeo] = useState(false);

  const [busca, setBusca] = useState('');
  const [buscandoEndereco, setBuscandoEndereco] = useState(false);
  const [erroBusca, setErroBusca] = useState('');

  function solicitarGeolocalizacao() {
    if (!navigator.geolocation) {
      setErroBusca('Seu navegador não suporta geolocalização.');
      setMostrarPrompt(false);
      return;
    }

    setCarregandoGeo(true);
    setErroBusca('');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPontoReferencia({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
          label: 'Sua localização atual',
        });
        setBusca('Sua localização atual');
        setCarregandoGeo(false);
        setMostrarPrompt(false);
      },
      () => {
        setErroBusca('Não foi possível obter sua localização. Tente buscar um endereço.');
        setCarregandoGeo(false);
        setMostrarPrompt(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  async function buscarEndereco(e: FormEvent) {
    e.preventDefault();
    const termo = busca.trim();
    if (!termo || termo === 'Sua localização atual') return;

    setBuscandoEndereco(true);
    setErroBusca('');

    try {
      const resultado = await buscarEnderecoSP(termo);
      if (!resultado) {
        setErroBusca('Endereço não encontrado em São Paulo.');
      } else {
        setPontoReferencia(resultado);
        setBusca(resultado.label);
      }
    } catch {
      setErroBusca('Erro ao buscar endereço. Tente novamente.');
    } finally {
      setBuscandoEndereco(false);
    }
  }

  function limparBusca() {
    setPontoReferencia(null);
    setBusca('');
    setErroBusca('');
  }

  return {
    pontoReferencia,
    mostrarPrompt,
    fecharPrompt: () => setMostrarPrompt(false),
    carregandoGeo,
    busca,
    setBusca,
    buscandoEndereco,
    erroBusca,
    solicitarGeolocalizacao,
    buscarEndereco,
    limparBusca,
  };
}