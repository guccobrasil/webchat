
import { MessagesSquare, LogOut } from "lucide-react";

export function ChatHeader({ email, onlineCount, onSignOut }) {
  return (
    <header className="flex h-20 items-center justify-between gap-4 border-b border-zinc-800 bg-zinc-950 px-4 sm:px-6">

      {/* Identidade do WebChat */}
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600">
          <MessagesSquare size={24} strokeWidth={1.8} />
        </div>

        <div>
          <h1 className="text-lg font-semibold tracking-tight text-white">
            TáGarela
          </h1>

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-green-500" />

            <span className="text-xs text-zinc-400">
              {onlineCount} {onlineCount === 1 ? "usuário online" : "usuários online"}
            </span>
          </div>
        </div>
      </div>

      {/* Usuário conectado */}
      <div className="flex min-w-0 items-center gap-4">

        <div className="hidden min-w-0 text-right sm:block">
          <p className="max-w-[220px] truncate text-sm font-medium text-zinc-200">
            {email}
          </p>

          <p className="text-xs text-zinc-500">
            Conectado
          </p>
        </div>

        <div className="hidden h-8 w-px bg-zinc-800 sm:block" />

        {/* Botão de sair */}
        <button
          type="button"
          onClick={onSignOut}
          title="Sair"
          aria-label="Sair"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-zinc-800 text-zinc-400 transition-colors hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
        >
          <LogOut size={20} strokeWidth={1.8} />
        </button>

      </div>
    </header>
  );
}
