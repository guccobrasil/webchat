
import { useState } from "react";
import { Info } from "lucide-react";

function Avatar({ src, name }) {
  const [failedSrc, setFailedSrc] = useState(null);

  const initial = (name || "U").trim().charAt(0).toUpperCase();

  if (!src || failedSrc === src) {
    return (
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800 text-sm font-semibold text-zinc-300">
        {initial}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name || "Avatar"}
      onError={() => setFailedSrc(src)}
      className="h-9 w-9 shrink-0 rounded-full border border-zinc-700 object-cover"
    />
  );
}

export function ChatMessage({
  msg,
  currentUserEmail,
  formatTime,
}) {
  // Mensagens do sistema
  if (msg.isSystem) {
    return (
      <div className="my-2 flex w-full justify-center">
        <span className="flex max-w-full items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/80 px-4 py-1.5 text-xs text-zinc-400">
          <Info size={13} className="shrink-0" />
          {msg.message}
        </span>
      </div>
    );
  }

  const isMyMessage = msg.user_email === currentUserEmail;
  const userName = msg.user_name || msg.user_email || "Usuário";

  return (
    <div
      className={`flex w-full items-end gap-2 ${
        isMyMessage ? "justify-end" : "justify-start"
      }`}
    >

      {/* Avatar de quem enviou */}
      {!isMyMessage && (
        <Avatar src={msg.avatar} name={userName} />
      )}

      {/* Balão da mensagem */}
      <div className="flex min-w-0 max-w-[80%] flex-col sm:max-w-[65%]">
        <div
          className={`rounded-2xl px-4 py-2.5 shadow-sm ${
            isMyMessage
              ? "rounded-br-sm bg-blue-600 text-white"
              : "rounded-bl-sm border border-zinc-700/50 bg-zinc-800 text-zinc-100"
          }`}
        >

          {!isMyMessage && (
            <span className="mb-1 block break-words text-xs font-semibold text-blue-300">
              {userName}
            </span>
          )}

          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">
            {msg.message}
          </p>

          {/* Horário dentro do balão */}
          <div
            className={`mt-1 flex justify-end text-[10px] ${
              isMyMessage ? "text-blue-100/80" : "text-zinc-400"
            }`}
          >
            {formatTime(msg.timestamp)}
          </div>

        </div>
      </div>

      {/* Avatar do usuário atual */}
      {isMyMessage && (
        <Avatar src={msg.avatar} name={userName} />
      )}

    </div>
  );
}
