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
    <main className="flex min-h-screen items-center justify-center bg-black p-4 text-white">
      <section aria-labelledby="login-tittle" className="w-full max-w-md rounded-xl border border-gray-400 p-8 sm:p-15">

        <h1 id="login-tittle" className="text-center text-3xl font-bold">Bem-vindo ao WebChat</h1>
        <p className="mt-3 text-center text-gray-400">Entre com e-mail e senha ou com sua conta Google.</p>

        <form onSubmit={handleSubmit}>
        <div className="mt-6 space-y-4">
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
              className="mt-1 w-full rounded-lg border border-gray-600 p-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-800"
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
              className="mt-1 w-full rounded-lg border border-gray-600 p-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-800"
            />
          </div>
        </div>



        <button
          type="submit"
          disabled={loading}
          aria-busy={loading}
          className="mt-8 flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
        >
          {loading ? "Aguarde..." : "Entrar"}
        </button>
        </form>

        <button
          type="button"
          onClick={carregandoGoogle}
          disabled={loading}
          aria-busy={loading}
          className="mt-2 flex w-full items-center justify-center gap-3 rounded-lg bg-black px-4 py-3 font-semibold text-white transition-colors hover:bg-gray-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 disabled:cursor-wait disabled:opacity-60"
        >

          Entrar com Google
        </button>

        {error && <p role="alert" className="mt-4 text-center text-sm text-red-400">{error}</p>}
        <p className="mt-6 text-center text-sm text-gray-400">
          Ainda não tem conta?{" "}
          <button type="button" onClick={onRegister} disabled={loading} className="rounded text-blue-400 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 disabled:opacity-60">Cadastre-se</button>
        </p>
      </section>
    </main>
  );
}
