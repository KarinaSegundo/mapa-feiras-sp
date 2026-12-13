import { useState } from 'react';
import { MapView } from './components/MapView';
import { LocationPrompt } from './components/LocationPrompt';
import { FilterBar } from './components/FilterBar';
import { MapLegend } from './components/MapLegend';
import { RadiusControl } from './components/RadiusControl';
import { FeiraDrawer } from './components/FeiraDrawer';
import { useLocalizacao } from './hooks/useLocalizacao';
import { useFeirasFiltradas } from './hooks/useFeirasFiltradas';

export function App() {
  const [listaAberta, setListaAberta] = useState(false);

  const {
    pontoReferencia,
    mostrarPrompt,
    fecharPrompt,
    carregandoGeo,
    busca,
    setBusca,
    buscandoEndereco,
    erroBusca,
    solicitarGeolocalizacao,
    buscarEndereco,
    limparBusca,
  } = useLocalizacao();

  const {
    hoje,
    diaSelecionado,
    setDiaSelecionado,
    tipoSelecionado,
    alternarTipo,
    raioMetros,
    setRaioMetros,
    feirasComDistancia,
    feirasFiltradas,
  } = useFeirasFiltradas(pontoReferencia);

  function handleLimparBusca() {
    limparBusca();
    setListaAberta(false);
  }

  return (
    <div className="fixed inset-0 h-dvh w-screen overflow-hidden">
      {mostrarPrompt && (
        <LocationPrompt
          onPermitir={solicitarGeolocalizacao}
          onRecusar={fecharPrompt}
          carregando={carregandoGeo}
        />
      )}

      <FilterBar
        hoje={hoje}
        diaSelecionado={diaSelecionado}
        onChangeDia={setDiaSelecionado}
        busca={busca}
        onChangeBusca={setBusca}
        onBuscarEndereco={buscarEndereco}
        onLimparBusca={handleLimparBusca}
        onSolicitarGeo={solicitarGeolocalizacao}
        temPontoReferencia={Boolean(pontoReferencia)}
        buscandoEndereco={buscandoEndereco}
        carregandoGeo={carregandoGeo}
        erroBusca={erroBusca}
      />

      <MapLegend
        tipoSelecionado={tipoSelecionado}
        onToggleTipo={alternarTipo}
      />

      {pontoReferencia && (
        <RadiusControl
          raioMetros={raioMetros}
          onChangeRaio={setRaioMetros}
          totalFeiras={feirasFiltradas.length}
          onAbrirLista={() => setListaAberta(true)}
        />
      )}

      <FeiraDrawer
        aberto={listaAberta && Boolean(pontoReferencia)}
        onFechar={() => setListaAberta(false)}
        feiras={feirasComDistancia}
        raioMetros={raioMetros}
      />

      <MapView
        feiras={feirasFiltradas}
        pontoReferencia={pontoReferencia}
        raioMetros={raioMetros}
      />
    </div>
  );
}

export default App;