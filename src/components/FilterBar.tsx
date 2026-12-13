import { useRef, type FormEvent } from 'react';
import { Loader2, Navigation, Search, X } from 'lucide-react';
import type { DiaSemana } from '../types/feira';
import { DIAS } from '../constants/feiras';

interface FilterBarProps {
  hoje: DiaSemana;
  diaSelecionado: DiaSemana | 'todos';
  onChangeDia: (dia: DiaSemana | 'todos') => void;
  busca: string;
  onChangeBusca: (valor: string) => void;
  onBuscarEndereco: (e: FormEvent) => void;
  onLimparBusca: () => void;
  onSolicitarGeo: () => void;
  temPontoReferencia: boolean;
  buscandoEndereco: boolean;
  carregandoGeo: boolean;
  erroBusca: string;
}

export function FilterBar({
  hoje,
  diaSelecionado,
  onChangeDia,
  busca,
  onChangeBusca,
  onBuscarEndereco,
  onLimparBusca,
  onSolicitarGeo,
  temPontoReferencia,
  buscandoEndereco,
  carregandoGeo,
  erroBusca,
}: FilterBarProps) {
  const inputBuscaRef = useRef<HTMLInputElement>(null);

  const podeSubmeterBusca =
    busca.trim().length > 0 && busca.trim() !== 'Sua localização atual';

  function handleSubmit(e: FormEvent) {
    inputBuscaRef.current?.blur();
    onBuscarEndereco(e);
  }

  return (
    <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[1000] flex w-[92vw] max-w-md flex-col items-center gap-2">
      <form
        onSubmit={handleSubmit}
        className="flex w-full items-center gap-2 rounded-full border border-slate-200/80 bg-white/95 px-3.5 py-2 shadow-sm backdrop-blur"
      >
        <Search className="h-4 w-4 shrink-0 text-slate-400" />

        <input
          ref={inputBuscaRef}
          type="search"
          enterKeyHint="search"
          value={busca}
          onFocus={() => {
            if (busca === 'Sua localização atual') onChangeBusca('');
          }}
          onChange={(e) => onChangeBusca(e.target.value)}
          placeholder="Buscar rua, bairro ou CEP em SP..."
          className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400 [&::-webkit-search-cancel-button]:hidden"
        />

        {(busca || temPontoReferencia) && (
          <button
            type="button"
            onClick={onLimparBusca}
            title="Limpar busca e raio"
            className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        {podeSubmeterBusca ? (
          <button
            type="submit"
            disabled={buscandoEndereco}
            title="Buscar endereço"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700 disabled:opacity-60"
          >
            {buscandoEndereco ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Search className="h-3.5 w-3.5" />
            )}
          </button>
        ) : (
          <button
            type="button"
            onClick={onSolicitarGeo}
            title="Usar minha localização"
            className="rounded-full p-1 text-blue-600 hover:bg-blue-50"
          >
            {carregandoGeo ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Navigation className="h-4 w-4" />
            )}
          </button>
        )}
      </form>

      {erroBusca && (
        <div className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-700 shadow-sm">
          {erroBusca}
        </div>
      )}

      <div className="flex w-full items-center justify-between gap-0.5 rounded-full border border-slate-200/80 bg-white/95 px-1.5 py-1 shadow-sm backdrop-blur">
        <button
          onClick={() => onChangeDia('todos')}
          className={`rounded-full px-2 py-1 text-[11px] transition sm:px-2.5 sm:text-xs ${
            diaSelecionado === 'todos'
              ? 'bg-blue-50 font-semibold text-blue-700 ring-1 ring-blue-200'
              : 'font-medium text-slate-600 hover:bg-slate-100'
          }`}
        >
          Todos
        </button>

        {DIAS.map((dia, index) => {
          const valor = index as DiaSemana;
          const ativo = diaSelecionado === valor;
          return (
            <button
              key={dia}
              onClick={() => onChangeDia(valor)}
              className={`relative rounded-full px-1.5 py-1 text-[11px] transition sm:px-2.5 sm:text-xs ${
                ativo
                  ? 'bg-blue-50 font-semibold text-blue-700 ring-1 ring-blue-200'
                  : 'font-medium text-slate-600 hover:bg-slate-100'
              }`}
            >
              {dia}
              {valor === hoje && (
                <span
                  className={`absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full ${
                    ativo ? 'bg-blue-600' : 'bg-orange-500'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}