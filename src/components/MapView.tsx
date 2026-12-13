import { useEffect } from 'react';
import L from 'leaflet';
import { MapContainer, TileLayer, CircleMarker, Circle, Popup, useMap } from 'react-leaflet';
import { CENTRO_SP, DIAS_EXTENSO, TIPO_CONFIG } from '../constants/feiras';
import type { Feira } from '../types/feira';
import { calcularDistanciaMetros, formatarDistancia, type PontoReferencia } from '../utils/geo';

interface MapViewProps {
  feiras: Feira[];
  pontoReferencia: PontoReferencia | null;
  raioMetros: number;
}

function MapController({
  ponto,
  raioMetros,
}: {
  ponto: PontoReferencia | null;
  raioMetros: number;
}) {
  const map = useMap();

  useEffect(() => {
    if (ponto) {
      const bounds = L.latLng(ponto.lat, ponto.lng).toBounds(raioMetros * 2);
      map.flyToBounds(bounds, {
        paddingTopLeft: [24, 130],
        paddingBottomRight: [24, 130],
        duration: 1,
      });
    }
  }, [ponto, raioMetros, map]);

  return null;
}

export function MapView({ feiras, pontoReferencia, raioMetros }: MapViewProps) {
  return (
      <MapContainer
        center={CENTRO_SP}
        zoom={12}
        zoomControl={false}
        className="h-full w-full z-0"
      >
      <TileLayer
        attribution="Tiles &copy; Esri"
        url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}"
      />
      <TileLayer
        url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}"
      />

      <MapController ponto={pontoReferencia} raioMetros={raioMetros} />

      {pontoReferencia && (
        <>
          <Circle
            center={[pontoReferencia.lat, pontoReferencia.lng]}
            radius={raioMetros}
            interactive={false}
            pathOptions={{
              color: '#3b82f6',
              weight: 1,
              fillColor: '#3b82f6',
              fillOpacity: 0.06,
              dashArray: '5 5',
            }}
          />
          <CircleMarker
            center={[pontoReferencia.lat, pontoReferencia.lng]}
            radius={6}
            pathOptions={{
              color: '#ffffff',
              weight: 3,
              fillColor: '#2563eb',
              fillOpacity: 1,
            }}
          >
            <Popup>
              <span className="text-xs font-medium text-zinc-800">
                {pontoReferencia.label}
              </span>
            </Popup>
          </CircleMarker>
        </>
      )}

      {feiras.map((feira) => {
        const config = TIPO_CONFIG[feira.tipo];
        const distancia = pontoReferencia
          ? calcularDistanciaMetros(
              pontoReferencia.lat,
              pontoReferencia.lng,
              feira.lat,
              feira.lng
            )
          : null;

        return (
          <CircleMarker
            key={feira.id}
            center={[feira.lat, feira.lng]}
            radius={7}
            pathOptions={{
              color: '#ffffff',
              weight: 2,
              fillColor: config.cor,
              fillOpacity: 0.95,
            }}
          >
            <Popup>
              <div className="min-w-48 space-y-1.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${config.badgeClass}`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: config.cor }}
                  />
                  {config.label}
                </span>

                <p className="font-semibold text-sm text-zinc-900 !my-0">
                  {feira.nome}
                </p>

                <p className="text-xs text-zinc-600 !my-0">
                  {feira.endereco}
                  {feira.bairro ? ` — ${feira.bairro}` : ''}
                </p>

                <p className="text-xs font-medium text-zinc-800 !my-0">
                  {DIAS_EXTENSO[feira.diaSemana]} • {feira.horario}
                </p>

                {distancia !== null && (
                  <p className="text-xs font-medium text-blue-600 !my-0">
                    A {formatarDistancia(distancia)} de distância
                  </p>
                )}

                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${feira.lat},${feira.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block pt-1 text-xs font-medium text-blue-600 hover:underline"
                >
                  Abrir rota no Google Maps →
                </a>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}