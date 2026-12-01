
import { useEffect, useRef } from "react";
import { ChatHeader } from "../components/Chat/ChatHeader";
import { ChatMessage } from "../components/Chat/ChatMessage";
import { ChatInput } from "../components/Chat/ChatInput";
import chatBackground from "../assets/chat-background.png";

export default function Chat({
  session,
  messages,
  newMessage,
  setNewMessage,
  usersOnline,
  signOut,
  sendMessage,
  formatTime,
}) {
  const chatContainerRef = useRef(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  return (
    <main className="flex h-dvh w-full items-center justify-center bg-black text-white sm:p-4">
      <section className="flex h-full w-full max-w-[1400px] flex-col overflow-hidden border border-zinc-800 bg-zinc-950 sm:h-[94dvh] sm:rounded-2xl shadow-2xl">

        {/* Cabeçalho */}
        <div className="shrink-0">
          <ChatHeader
            email={session.user.email}
            onlineCount={usersOnline.length}
            onSignOut={signOut}
          />
        </div>

        {/* Área de mensagens */}
        <div
          ref={chatContainerRef}
          className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4 sm:p-6"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.50), rgba(0, 0, 0, 0.50)), url(${chatBackground})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          {messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              msg={msg}
              currentUserEmail={session.user.email}
              formatTime={formatTime}
            />
          ))}
        </div>

        {/* Campo de envio */}
        <div className="shrink-0">
          <ChatInput
            newMessage={newMessage}
            setNewMessage={setNewMessage}
            sendMessage={sendMessage}
          />
        </div>

      </section>
    </main>
  );
}
