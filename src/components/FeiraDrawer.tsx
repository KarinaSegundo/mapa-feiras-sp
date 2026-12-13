import { ExternalLink, X } from 'lucide-react';
import { DIAS_EXTENSO, TIPO_CONFIG } from '../constants/feiras';
import type { Feira } from '../types/feira';
import { formatarDistancia } from '../utils/geo';

export interface FeiraComDistancia {
  feira: Feira;
  distancia: number | null;
}

interface FeiraDrawerProps {
  aberto: boolean;
  onFechar: () => void;
  feiras: FeiraComDistancia[];
  raioMetros: number;
}

export function FeiraDrawer({
  aberto,
  onFechar,
  feiras,
  raioMetros,
}: FeiraDrawerProps) {
  if (!aberto) return null;

  return (
    <div
      className="fixed inset-0 z-[1500] flex items-end justify-center bg-slate-900/25 backdrop-blur-[1px]"
      onClick={onFechar}
    >
      <div
        className="flex max-h-[75vh] w-full max-w-lg flex-col rounded-t-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              {feiras.length}{' '}
              {feiras.length === 1 ? 'feira encontrada' : 'feiras encontradas'}
            </h2>
            <p className="text-xs text-slate-500">
              Raio de {raioMetros / 1000} km • ordenadas por distância
            </p>
          </div>
          <button
            onClick={onFechar}
            className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="divide-y divide-slate-100 overflow-y-auto px-5 py-2">
          {feiras.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500">
              Nenhuma feira encontrada com os filtros selecionados.
            </p>
          ) : (
            feiras.map(({ feira, distancia }) => {
              const config = TIPO_CONFIG[feira.tipo];
              return (
                <div key={feira.id} className="flex items-start justify-between gap-3 py-3.5">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${config.badgeClass}`}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: config.cor }}
                        />
                        {config.labelCurto}
                      </span>
                      {distancia !== null && (
                        <span className="text-xs font-medium text-blue-600">
                          {formatarDistancia(distancia)}
                        </span>
                      )}
                    </div>

                    <p className="text-sm font-semibold text-slate-900">{feira.nome}</p>
                    <p className="text-xs text-slate-600">
                      {feira.endereco}
                      {feira.bairro ? ` — ${feira.bairro}` : ''}
                    </p>
                    <p className="text-xs font-medium text-slate-700">
                      {DIAS_EXTENSO[feira.diaSemana]} • {feira.horario}
                    </p>
                  </div>

                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${feira.lat},${feira.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    <span>Rota</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}