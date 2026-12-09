export type DiaSemana = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = Domingo ... 6 = Sábado

export type TipoFeira = 'tradicional' | 'organica' | 'noturna';

export interface Feira {
  id: string;
  nome: string;
  endereco: string;
  referencia?: string;
  bairro: string;
  subprefeitura: string;
  diaSemana: DiaSemana;
  horario: string; // ex: "07:00 - 13:00"
  tipo: TipoFeira;
  lat: number;
  lng: number;
}