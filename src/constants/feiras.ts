import type { DiaSemana, TipoFeira } from '../types/feira';

export const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'] as const;

export const OPCOES_RAIO = [1000, 3000, 5000] as const;

export const CENTRO_SP: [number, number] = [-23.5505, -46.6333];

export const DIAS_EXTENSO: Record<DiaSemana, string> = {
  0: 'Domingo',
  1: 'Segunda-feira',
  2: 'Terça-feira',
  3: 'Quarta-feira',
  4: 'Quinta-feira',
  5: 'Sexta-feira',
  6: 'Sábado',
};

export const TIPO_CONFIG: Record<
  TipoFeira,
  { label: string; labelCurto: string; cor: string; badgeClass: string }
> = {
  tradicional: {
    label: 'Feira Tradicional',
    labelCurto: 'Tradicional',
    cor: '#ea580c',
    badgeClass: 'bg-orange-100 text-orange-800',
  },
  organica: {
    label: 'Feira Orgânica',
    labelCurto: 'Orgânica',
    cor: '#16a34a',
    badgeClass: 'bg-green-100 text-green-800',
  },
  noturna: {
    label: 'Feira Noturna',
    labelCurto: 'Noturna',
    cor: '#4f46e5',
    badgeClass: 'bg-indigo-100 text-indigo-800',
  },
};