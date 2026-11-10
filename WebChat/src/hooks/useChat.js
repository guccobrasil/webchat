import { useEffect, useState, useRef, useCallback } from "react";
import { supabase } from "../services/supabaseCliente";

const accountPreferenceKey = "webchat:has-account";

async function fetchHistory() {
  const { data, error } = await supabase
    .from("messages")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(25);

  if (error) {
    console.error("Erro ao buscar histórico de mensagens:", error);
    return null;
  }

  return data?.reverse().map((msg) => ({
    id: msg.id,
    message: msg.content,
    user_email: msg.user_email,
    user_name: msg.user_name,
    avatar: msg.avatar,
    timestamp: msg.created_at,
    isSystem: false,
  }));
}

export function useChat() {
  const [session, setSession] = useState();
  const [hasAccount, setHasAccount] = useState(() => {
    try {
      return localStorage.getItem(accountPreferenceKey) === "true";
    } catch {
      return false;
    }
  });
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [usersOnline, setUsersOnline] = useState([]);

  const channelRef = useRef(null);

  const rememberAccount = useCallback(() => {
    setHasAccount(true);
    try {
      localStorage.setItem(accountPreferenceKey, "true");
    } catch {
      // A preferência vale apenas até a página ser recarregada.
    }
  }, []);

  // 1. Gerenciamento de Sessão de Usuário
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        rememberAccount();
      } else {
        setUsersOnline([]);
        setMessages([]);
      }
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, [rememberAccount]);

  const signUp = async (credentials) => {
    const result = await supabase.auth.signUp(credentials);
    if (!result.error) rememberAccount();
    return result;
  };

  const signIn = (credentials) => supabase.auth.signInWithPassword(credentials);
  const signInWithGoogle = () => supabase.auth.signInWithOAuth({ provider: "google" });

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  // 2. Histórico, presença e eventos do banco
  const userId = session?.user?.id;
  const userName = session?.user?.user_metadata?.full_name || session?.user?.email;

  useEffect(() => {
    if (!userId) return;

    let active = true;
    fetchHistory().then((history) => {
      if (active && history) setMessages(history);
    });

    const roomOne = supabase.channel("room_one", {
      config: {
        presence: { key: userId },
      },
    });

    channelRef.current = roomOne;

    // Listener do Postgres Realtime (Quando outra pessoa insere uma nova mensagem)
    roomOne.on(
      "postgres_changes",
      { event: "INSERT", schema: "public", table: "messages" },
      (payload) => {
        const newMsg = payload.new;

        setMessages((prev) => {
          // Evita duplicar na tela se a mensagem já foi adicionada pela atualização otimista
          if (prev.some((m) => m.id === newMsg.id)) return prev;
          return [
            ...prev,
            {
              id: newMsg.id,
              message: newMsg.content,
              user_email: newMsg.user_email,
              user_name: newMsg.user_name,
              avatar: newMsg.avatar,
              timestamp: newMsg.created_at,
              isSystem: false,
            },
          ];
        });
      }
    );

    // Listener de Presença (Detecção de múltiplos logins)
    roomOne.on("presence", { event: "sync" }, () => {
      const state = roomOne.presenceState();
      let userConnectionCount = 0;

      Object.values(state).forEach((presences) => {
        presences.forEach((presence) => {
          if (presence.id === userId) userConnectionCount++;
        });
      });

      if (userConnectionCount > 1) {
        alert("Sua conta foi conectada em outro local/aba. Desconectando...");
        signOut();
        return;
      }

      setUsersOnline(Object.keys(state));
    });

    // Listener de Presença (Notificação de entrada de usuários)
    roomOne.on("presence", { event: "join" }, ({ newPresences }) => {
      newPresences.forEach((presence) => {
        if (presence.id === userId) return; // Ignora aviso de si mesmo

        setMessages((prev) => [
          ...prev,
          {
            id: `sys-join-${presence.id}-${Date.now()}`,
            isSystem: true,
            message: `${presence.user_name || "Um usuário"} entrou na sala`,
            timestamp: new Date().toISOString(),
          },
        ]);
      });
    });

    roomOne.subscribe(async (status) => {
      if (status === "SUBSCRIBED") {
        await roomOne.track({
          id: userId,
          user_name: userName,
          online_at: new Date().toISOString(),
        });
      }
    });

    return () => {
      active = false;
      roomOne.unsubscribe();
      channelRef.current = null;
    };
  }, [userId, userName]);

  // 3. Envio de mensagem
  const sendMessage = async (e) => {
    e.preventDefault();
    const trimmedMessage = newMessage.trim();

    if (!trimmedMessage || !session) return;

    const messageData = {
      content: trimmedMessage,
      user_email: session.user.email,
      user_name: session.user.user_metadata?.full_name || session.user.email,
      avatar: session.user.user_metadata?.avatar_url || null,
    };

    // Insere no banco e retorna a linha recém-criada (.select())
    const { data, error } = await supabase.from("messages").insert([messageData]).select();

    if (error) {
      console.error("Erro ao enviar mensagem:", error.message);
    } else {
      setNewMessage(""); // Limpa o input

      // Atualização otimista imediata na tela do remetente
      if (data && data.length > 0) {
        const createdMsg = data[0];
        setMessages((prev) => {
          if (prev.some((m) => m.id === createdMsg.id)) return prev;
          return [
            ...prev,
            {
              id: createdMsg.id,
              message: createdMsg.content,
              user_email: createdMsg.user_email,
              user_name: createdMsg.user_name,
              avatar: createdMsg.avatar,
              timestamp: createdMsg.created_at,
              isSystem: false,
            },
          ];
        });
      }
    }
  };

  const formatTime = useCallback((isoString) => {
    if (!isoString) return "";
    return new Date(isoString).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }, []);

  return {
    session,
    hasAccount,
    messages,
    newMessage,
    setNewMessage,
    usersOnline,
    signUp,
    signIn,
    signInWithGoogle,
    signOut,
    sendMessage,
    formatTime,
  };
}
