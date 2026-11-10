import { useState } from "react";

const fieldClass = "w-full rounded-lg border border-gray-950 bg-gray-200 px-3 py-2.5 text-gray-950 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-950/70";

const errorMessages = {
  invalid_credentials: "E-mail ou senha incorretos.",
  email_not_confirmed: "Confirme seu e-mail antes de entrar.",
  weak_password: "Escolha uma senha que atenda aos requisitos de segurança do projeto.",
  signup_disabled: "O cadastro está indisponível no momento.",
  over_email_send_rate_limit: "Aguarde um pouco antes de solicitar outro e-mail.",
  over_request_rate_limit: "Muitas tentativas. Aguarde um pouco e tente novamente.",
};

export function AuthScreen({ hasAccount, onSignUp, onSignIn, onGoogleSignIn }) {
  const [isSigningUp, setIsSigningUp] = useState(!hasAccount);
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (pending) return;

    const fields = new FormData(event.currentTarget);
    const credentials = { email: email.trim(), password: fields.get("password") };
    const fullName = isSigningUp ? fields.get("name").trim() : "";

    setError("");
    setNotice("");
    if (isSigningUp && !fullName) {
      setError("Informe seu nome.");
      return;
    }

    setPending(true);
    try {
      if (isSigningUp) {
        const { data, error } = await onSignUp({
          ...credentials,
          options: { data: { full_name: fullName } },
        });
        if (error) throw error;
        if (!data.session) {
          setEmail(credentials.email);
          setIsSigningUp(false);
          setNotice("Confira sua caixa de entrada para confirmar o e-mail. Se já confirmou a conta, entre com sua senha.");
        }
      } else {
        const { error } = await onSignIn(credentials);
        if (error) throw error;
      }
    } catch (error) {
      const fallback = isSigningUp
        ? "Não foi possível criar a conta. Confira os dados e tente novamente."
        : "Não foi possível entrar. Tente novamente.";
      setError(errorMessages[error.code] ?? fallback);
    } finally {
      setPending(false);
    }
  }

  async function handleGoogleSignIn() {
    if (pending) return;

    setError("");
    setPending(true);
    try {
      const { error } = await onGoogleSignIn();
      if (error) throw error;
    } catch {
      setError("Não foi possível entrar com Google. Tente novamente.");
    } finally {
      setPending(false);
    }
  }

  function switchScreen() {
    setIsSigningUp(!isSigningUp);
    setError("");
    setNotice("");
  }

  return (
    <main
      lang="pt-BR"
      className="grid min-h-dvh place-items-center bg-gray-950 bg-cover bg-center bg-no-repeat p-4 text-black"

    >
      <section aria-labelledby="auth-title" className="w-full max-w-[448px] rounded-2xl  bg-white/100 p-6 shadow-xl sm:p-8">

        <h1 id="auth-title" className="text-3xl font-bold">
          {isSigningUp ? "Crie sua conta" : "Entre no WebChat"}
        </h1>
        <p className="mt-2 text-sm text-gray-800">
          {isSigningUp ? "Preencha seus dados para participar do melhor ambiente de conversa." : "Use seu e-mail e senha para acessar a conversa."}
        </p>

        {notice && <p role="status" className="mt-4 rounded-lg bg-blue-950 p-3 text-sm text-blue-100">{notice}</p>}
        {error && <p role="alert" className="mt-4 rounded-lg bg-red-950 p-3 text-sm text-red-100">{error}</p>}

        <form onSubmit={handleSubmit} className="mt-6">
          <fieldset disabled={pending} className="space-y-4">
            {isSigningUp && (
              <label className="block space-y-1.5 text-sm font-medium">
                <span>Nome</span>
                <input name="name" autoComplete="name" required className={fieldClass} />
              </label>
            )}
            <label className="block space-y-1.5 text-sm font-medium">
              <span>E-mail</span>
              <input name="email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} className={fieldClass} />
            </label>
            <label className="block space-y-1.5 text-sm font-medium">
              <span>Senha</span>
              <input
                key={isSigningUp ? "new-password" : "current-password"}
                name="password"
                type="password"
                autoComplete="off"
                minLength={isSigningUp ? 6 : undefined}
                aria-describedby={isSigningUp ? "password-help" : undefined}
                required
                className={fieldClass}
              />
              {isSigningUp && <span id="password-help" className="block text-xs text-gray-800">Use pelo menos 6 caracteres para sua segurança.</span>}
            </label>
            <button
              type="submit"
              className="w-full rounded-lg bg-gray-950 px-4 py-2.5 font-semibold text-white hover:bg-blue-900 disabled:opacity-50">
              {isSigningUp ? "Criar conta" : "Entrar"}
            </button>
          </fieldset>
        </form>

        <button type="button" onClick={handleGoogleSignIn} disabled={pending} className="mt-3 w-full rounded-lg border border-white-600 px-4 py-2.5 font-semibold hover:bg-blue-200 disabled:opacity-50">
          Entrar com Googlo
        </button>
        {pending && <p role="status" className="mt-3 text-center text-sm text-gray-300">Aguarde…</p>}

        <p className="mt-5 text-center text-sm text-gray-950">
          {isSigningUp ? "Já tem uma conta?" : "Ainda não tem conta?"}{" "}
          <button type="button" onClick={switchScreen} disabled={pending} className="font-semibold text-blue-950 hover:underline disabled:opacity-50">
            {isSigningUp ? "Fazer login" : "Cadastre-se"}
          </button>
        </p>
      </section>
    </main>
  );
}
