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
    <main className="flex h-dvh w-full items-center justify-center bg-black p-3 text-white sm:p-6">

      <section className="flex h-full w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 sm:h-[85dvh]">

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
          className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 sm:p-6"
          style={{
            backgroundImage: `url(${chatBackground})`,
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