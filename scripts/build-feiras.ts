import fs from 'node:fs';
import path from 'node:path';
import proj4 from 'proj4';
import type { DiaSemana, Feira, TipoFeira } from '../src/types/feira';

const SIRGAS_2000_UTM_23S = '+proj=utm +zone=23 +south +ellps=GRS80 +towgs84=0,0,0,0,0,0,0 +units=m +no_defs';
const WGS84 = 'EPSG:4326';

const INPUT_PATH = path.resolve('scripts/feiras-raw.geojson');
const OUTPUT_PATH = path.resolve('src/data/feiras.json');

function normalizarDiaSemana(valor: string | null = ''): DiaSemana {
  const texto = (valor ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (texto.includes('dom')) return 0;
  if (texto.includes('seg')) return 1;
  if (texto.includes('ter')) return 2;
  if (texto.includes('qua')) return 3;
  if (texto.includes('qui')) return 4;
  if (texto.includes('sex')) return 5;
  return 6; // sábado
}

function inferirTipo(categoria: string | null = ''): TipoFeira {
  const codigo = (categoria ?? '').trim().toUpperCase();
  if (codigo === 'O' || codigo.includes('ORG')) return 'organica';
  if (codigo === 'N' || codigo.includes('NOT')) return 'noturna';
  return 'tradicional';
}

function extrairLatLng(coords: [number, number]): { lat: number; lng: number } {
  const [x, y] = coords;
  if (Math.abs(x) > 180 || Math.abs(y) > 90) {
    const [lng, lat] = proj4(SIRGAS_2000_UTM_23S, WGS84, [x, y]);
    return { lat, lng };
  }
  return { lat: y, lng: x };
}

function run() {
  const raw = JSON.parse(fs.readFileSync(INPUT_PATH, 'utf-8'));

  const feiras: Feira[] = raw.features
    .filter((f: any) => f.geometry?.coordinates)
    .map((f: any, index: number) => {
      const p = f.properties || {};
      const coords =
        f.geometry.type === 'Point'
          ? f.geometry.coordinates
          : f.geometry.coordinates[0];

      const { lat, lng } = extrairLatLng(coords);
      const tipo = inferirTipo(p.cd_tipo_categoria);

      return {
        id: String(p.cd_identificador || p.cd_registro || index + 1),
        nome: p.nm_equipamento || 'Feira Livre',
        endereco: p.tx_endereco_equipamento || 'Endereço não informado',
        referencia: p.tx_observacao || undefined,
        bairro: p.nm_bairro_equipamento || p.nm_distrito || '',
        subprefeitura: '',
        diaSemana: normalizarDiaSemana(p.tx_dia_funcionamento),
        horario:
          p.tx_horario_funcionamento ||
          (tipo === 'noturna' ? '16:00 - 21:00' : '08:00 - 14:00'),
        tipo,
        lat,
        lng,
      };
    });

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(feiras, null, 2), 'utf-8');
  console.log(`Sucesso: ${feiras.length} feiras salvas em src/data/feiras.json`);
}

run();