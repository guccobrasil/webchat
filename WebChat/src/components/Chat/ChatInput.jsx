
import { Send } from "lucide-react";

export function ChatInput({
  newMessage,
  setNewMessage,
  sendMessage,
}) {
  return (
    <form
      onSubmit={sendMessage}
      className="flex items-center gap-3 border-t border-zinc-800 bg-zinc-950 p-4 sm:px-6"
    >

      {/* Campo de mensagem */}
      <input
        value={newMessage}
        onChange={(e) => setNewMessage(e.target.value)}
        type="text"
        placeholder="Digite uma mensagem..."
        aria-label="Mensagem"
        autoComplete="off"
        className="h-12 min-w-0 flex-1 rounded-xl border border-zinc-800 bg-zinc-900 px-4 text-sm text-white outline-none transition-colors placeholder:text-zinc-500 focus:border-blue-500"
      />

      {/* Botão de envio */}
      <button
        type="submit"
        disabled={!newMessage.trim()}
        title="Enviar mensagem"
        aria-label="Enviar mensagem"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition-colors hover:bg-blue-500 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Send size={21} strokeWidth={1.8} />
      </button>

    </form>
  );
}
