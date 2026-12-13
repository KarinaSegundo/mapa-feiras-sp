import { MapPin } from 'lucide-react';

interface LocationPromptProps {
  onPermitir: () => void;
  onRecusar: () => void;
  carregando: boolean;
}

export function LocationPrompt({ onPermitir, onRecusar, carregando }: LocationPromptProps) {
  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-slate-900/30 p-4 backdrop-blur-xs">
      <div className="w-full max-w-sm space-y-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xl">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600">
          <MapPin className="h-5 w-5" />
        </div>

        <div className="space-y-1">
          <h2 className="text-base font-semibold text-slate-900">
            Encontrar feiras perto de você?
          </h2>
          <p className="text-sm text-slate-600">
            Usamos sua localização apenas para centralizar o mapa e mostrar as feiras próximas. Nada é salvo.
          </p>
        </div>

        <div className="flex flex-col gap-2 pt-1">
          <button
            onClick={onPermitir}
            disabled={carregando}
            className="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-60"
          >
            {carregando ? 'Obtendo localização...' : 'Permitir localização'}
          </button>
          <button
            onClick={onRecusar}
            disabled={carregando}
            className="w-full rounded-xl px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
          >
            Agora não, vou digitar um endereço
          </button>
        </div>
      </div>
    </div>
  );
}