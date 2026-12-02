import { useState } from "react";
import { supabase } from "../services/supabaseCliente";

export default function TelaLogin({ onGoogleLogin: loadGoogle, onRegister }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    if (loading) return;
    const formData = new FormData(event.currentTarget);
    setError("");
    setLoading(true);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: formData.get("email").trim(),
        password: formData.get("password"),
      });
      if (error) {
        setError(error.code === "email_not_confirmed"
          ? "Confirme seu e-mail antes de entrar."
          : "Não foi possível entrar. Verifique seu e-mail e senha e tente novamente.");
      }
    } catch {
      setError("Não foi possível conectar. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  async function carregandoGoogle() {
    setError("");
    setLoading(true);

    try {
      await loadGoogle();
    } catch {
      setError("Não foi possível entrar com o Google. Tente novamente.");
      setLoading(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-black text-white md:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-12 sm:px-10">
      <section aria-labelledby="login-tittle" className="w-full max-w-sm">

        <p className="mb-4 text-sm font-medium tracking-wide text-gray-400">Login</p>
        <h1 id="login-tittle" className="text-3xl font-medium tracking-tight">Bem-vindo ao TáGarela</h1>
        <p className="mt-2 text-sm text-gray-400">Entre na sua conta para continuar.</p>

        <form onSubmit={handleSubmit}>
        <div className="mt-8 space-y-5">
          <div>
            <label htmlFor="email" className="text-sm text-gray-300">
              E-mail
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Digite seu e-mail"
              className="mt-2 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-3 text-sm text-white placeholder:text-gray-500 transition-colors focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
          </div>

          <div>
            <label htmlFor="password" className="text-sm text-gray-300">
              Senha
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="Digite sua senha"
              className="mt-2 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-3 text-sm text-white placeholder:text-gray-500 transition-colors focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
          </div>
        </div>



        <button
          type="submit"
          disabled={loading}
          aria-busy={loading}
          className="mt-6 flex w-full items-center justify-center rounded-lg bg-white px-4 py-3 text-sm font-medium text-black transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 disabled:cursor-wait disabled:opacity-60"
        >
          {loading ? "Aguarde..." : "Entrar"}
        </button>
        </form>

        <div className="my-6 flex items-center gap-4" aria-hidden="true">
          <span className="h-px flex-1 bg-white/10" />
          <span className="text-xs text-gray-500">ou</span>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <button
          type="button"
          onClick={carregandoGoogle}
          disabled={loading}
          aria-busy={loading}
          className="flex w-full items-center justify-center rounded-lg border border-white/15 px-4 py-3 text-sm font-medium text-gray-200 transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 disabled:cursor-wait disabled:opacity-60"
        >

          Entrar com Google
        </button>

        {error && <p role="alert" className="mt-4 text-center text-sm text-red-400">{error}</p>}
        <p className="mt-8 text-center text-sm text-gray-500">
          Ainda não tem conta?{" "}
          <button type="button" onClick={onRegister} disabled={loading} className="rounded text-gray-200 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 disabled:opacity-60">Cadastre-se</button>
        </p>
      </section>
      </div>

<div className="hidden md:flex items-center justify-center">
  <img
    src="/chati.jpg"
    alt=""
   className="h-screen w-full object-cover"
  />
</div>
    </main>
  );
}
