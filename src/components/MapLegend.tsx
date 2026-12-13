import { TIPO_CONFIG } from '../constants/feiras';
import type { TipoFeira } from '../types/feira';

interface MapLegendProps {
  tipoSelecionado: TipoFeira | 'todos';
  onToggleTipo: (tipo: TipoFeira) => void;
}

export function MapLegend({ tipoSelecionado, onToggleTipo }: MapLegendProps) {
  return (
    <div className="absolute bottom-6 left-4 z-[1000] rounded-xl border border-slate-200/80 bg-white/95 p-2.5 shadow-sm backdrop-blur">
      <p className="mb-1.5 px-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">
        Tipos de feira
      </p>
      <div className="flex flex-col gap-1">
        {(Object.entries(TIPO_CONFIG) as [TipoFeira, (typeof TIPO_CONFIG)[TipoFeira]][]).map(
          ([key, item]) => {
            const ativo = tipoSelecionado === key;
            return (
              <button
                key={key}
                onClick={() => onToggleTipo(key)}
                className={`flex items-center gap-2 rounded-lg px-2 py-1 text-left text-xs transition ${
                  ativo
                    ? 'bg-blue-50 font-semibold text-blue-700 ring-1 ring-blue-200'
                    : 'font-medium text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.cor }}
                />
                <span>{item.label}</span>
              </button>
            );
          }
        )}
      </div>
    </div>
  );
}