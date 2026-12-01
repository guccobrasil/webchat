import { useChat } from "./hooks/useChat";
import { LoginScreen } from "./components/LoginScreen";
import Chat from "./pages/Chat";

export default function App() {
  const chat = useChat();

  if (!chat.session) {
    return <LoginScreen onSignIn={chat.signIn} />;
  }

  return <Chat {...chat} />;
}