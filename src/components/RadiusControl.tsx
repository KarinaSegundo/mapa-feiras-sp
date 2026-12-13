import { ChevronUp } from 'lucide-react';
import { OPCOES_RAIO } from '../constants/feiras';

interface RadiusControlProps {
  raioMetros: number;
  onChangeRaio: (raio: number) => void;
  totalFeiras: number;
  onAbrirLista: () => void;
}

export function RadiusControl({
  raioMetros,
  onChangeRaio,
  totalFeiras,
  onAbrirLista,
}: RadiusControlProps) {
  return (
    <div className="absolute bottom-6 right-4 z-[1000] flex flex-col items-stretch gap-1.5">
      <div className="flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/95 p-1 shadow-sm backdrop-blur">
        {OPCOES_RAIO.map((opcao) => {
          const ativo = raioMetros === opcao;
          return (
            <button
              key={opcao}
              onClick={() => onChangeRaio(opcao)}
              className={`flex-1 rounded-full px-2.5 py-1 text-center text-xs transition ${
                ativo
                  ? 'bg-blue-50 font-semibold text-blue-700 ring-1 ring-blue-200'
                  : 'font-medium text-slate-600 hover:bg-slate-100'
              }`}
            >
              {opcao / 1000} km
            </button>
          );
        })}
      </div>

      <button
        onClick={onAbrirLista}
        className="flex w-full items-center justify-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white shadow-md transition hover:bg-blue-700"
      >
        <span>
          {totalFeiras} {totalFeiras === 1 ? 'feira' : 'feiras'} em até {raioMetros / 1000} km
        </span>
        <ChevronUp className="h-3.5 w-3.5 shrink-0" />
      </button>
    </div>
  );
}