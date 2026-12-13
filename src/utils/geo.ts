export interface PontoReferencia {
  lat: number;
  lng: number;
  label: string;
}

/** Calcula a distância em metros entre duas coordenadas (fórmula de Haversine) */
export function calcularDistanciaMetros(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371000; // raio da Terra em metros
  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function formatarDistancia(metros: number): string {
  if (metros < 1000) return `${Math.round(metros)} m`;
  return `${(metros / 1000).toFixed(1).replace('.', ',')} km`;
}

/** Busca endereço em São Paulo usando Nominatim (OpenStreetMap, gratuito) */
export async function buscarEnderecoSP(query: string): Promise<PontoReferencia | null> {
  const q = encodeURIComponent(`${query}, São Paulo, SP, Brasil`);
  const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&q=${q}`;

  const res = await fetch(url, {
    headers: { 'Accept-Language': 'pt-BR' },
  });

  if (!res.ok) return null;

  const dados = await res.json();
  if (!dados.length) return null;

  return {
    lat: Number(dados[0].lat),
    lng: Number(dados[0].lon),
    label: dados[0].display_name.split(',').slice(0, 2).join(', '),
  };
}