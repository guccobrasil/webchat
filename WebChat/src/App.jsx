import { useState } from "react";
import { useChat } from "./hooks/useChat";
import Chat from "./pages/Chat";
import TelaLogin from "./pages/TelaLogin";
import TelaRegistro from "./pages/TelaRegistro";

export default function App() {
  const [authScreen, setAuthScreen] = useState("login");
  const chat = useChat();

  if (!chat.session) {
    return authScreen === "register" ? (
      <TelaRegistro onLogin={() => setAuthScreen("login")} />
    ) : (
      <TelaLogin
        onGoogleLogin={chat.signIn}
        onRegister={() => setAuthScreen("register")}
      />
    );
  }

  return <Chat {...chat} />;
}
