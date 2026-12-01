import { useEffect, useRef } from "react";
import { useChat } from "./hooks/useChat";
import { LoginScreen } from "./components/LoginScreen";
import { ChatHeader } from "./components/ChatHeader";
import { ChatMessage } from "./components/ChatMessage";
import { ChatInput } from "./components/ChatInput";

export default function App() {
  const {
    session,
    messages,
    newMessage,
    setNewMessage,
    usersOnline,
    signIn,
    signOut,
    sendMessage,
    formatTime,
  } = useChat();

  const chatContainerRef = useRef(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [messages]);

  if (!session) {
    return <LoginScreen onSignIn={signIn} />;
  }

  return (
    <div className="w-full flex h-screen justify-center items-center p-4 bg-gray-950 text-white">
      <div className="border border-gray-700 max-w-6xl w-full h-[80vh] rounded-lg flex flex-col justify-between shadow-2xl bg-gray-900">
        
        <ChatHeader
          email={session.user.email}
          onlineCount={usersOnline.length}
          onSignOut={signOut}
        />

        <div
          ref={chatContainerRef}
          className="p-4 flex flex-col overflow-y-auto flex-1 bg-gray-900/50"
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

        <ChatInput
          newMessage={newMessage}
          setNewMessage={setNewMessage}
          sendMessage={sendMessage}
        />

      </div>
    </div>
  );
}