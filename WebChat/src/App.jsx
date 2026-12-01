import { useState } from "react";
import { useChat } from "./hooks/useChat";
import Chat from "./pages/Chat";
import TelaLogin from "./pages/TelaLogin";
import TelaRegistro from "./pages/TelaRegistro";

function AuthScreen({ onGoogleLogin }) {
  const [authScreen, setAuthScreen] = useState("login");

  return authScreen === "register" ? (
      <TelaRegistro onLogin={() => setAuthScreen("login")} />
    ) : (
      <TelaLogin
        onGoogleLogin={onGoogleLogin}
        onRegister={() => setAuthScreen("register")}
      />
    );
}

export default function App() {
  const chat = useChat();

  if (!chat.session) {
    return <AuthScreen onGoogleLogin={chat.signIn} />;
  }

  return <Chat {...chat} />;
}
