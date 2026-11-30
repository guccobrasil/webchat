import { useState } from "react";

export default function TelaLogin({ onGoogleLogin: loadGoogle, onRegister }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
      <section aria-labelledby="login-little" className="w-full max-w-md rounded-xl border border-gray-400 p-8 sm:p-15">

        <h1 id="login-tittle" className="text-center text-3xl font-bold">Bem-vindo ao WebChat</h1>
        <p className="mt-3 text-center text-gray-400">Entre com sua conta Google para começar a conversar.</p>

        <div className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="text-sm text-gray-300">
              E-mail
            </label>
            <input
              id="email"
              name="email"
              type="email"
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
              autoComplete="current-password"
              placeholder="Digite sua senha"
              className="mt-1 w-full rounded-lg border border-gray-600 p-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-800"
            />
          </div>
        </div>



        <button
          type="button"
          className="mt-8 flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
        >
          Entrar
        </button>

        <button
          type="button"
          onClick={carregandoGoogle}
          disabled={loading}
          aria-busy={loading}
          className="mt-2 flex w-full items-center justify-center gap-3 rounded-lg bg-black px-4 py-3 font-semibold text-white transition-colors hover:bg-gray-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 disabled:cursor-wait disabled:opacity-60"
        >

          {loading ? "Entrar com Google" : "Entrar com Google"}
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
