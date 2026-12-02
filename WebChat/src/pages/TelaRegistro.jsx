import { useState } from "react";
import { supabase } from "../services/supabaseCliente";


export default function TelaRegistro({ onLogin }) {
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        if (loading) return;

        setError("");
        setSuccess("");

        const formData = new FormData(event.currentTarget);

        const nome = formData.get("name").trim();
        const email = formData.get("email").trim();
        const senha = formData.get("password");
        const confirmarSenha = formData.get("confirmPassword");

        if (!nome) {
            setError("Digite seu nome.");
            return;
        }

        if (senha !== confirmarSenha) {
            setError("As senhas precisam ser iguais.");
            return;
        }

        setLoading(true);
        try {
            const { data, error } = await supabase.auth.signUp({
                email,
                password: senha,
                options: { data: { full_name: nome } },
            });

            if (error) {
                const errorMessages = {
                    weak_password: "A senha não atende aos requisitos configurados no Supabase. Use uma senha mais forte.",
                    user_already_exists: "Não foi possível cadastrar com esses dados. Se já possui uma conta, tente entrar.",
                    email_exists: "Não foi possível cadastrar com esses dados. Se já possui uma conta, tente entrar.",
                    over_email_send_rate_limit: "Sistema de cadastro Instável, faça login com google.",
                    over_request_rate_limit: "Muitas tentativas de cadastro. Aguarde antes de tentar novamente.",
                    email_address_not_authorized: "O serviço de e-mail do projeto não permite enviar para este endereço. Troque o email por favor !",
                    email_address_invalid: "Informe um endereço de e-mail válido.",
                    signup_disabled: "O cadastro de novas contas está desabilitado no Supabase.",
                    email_provider_disabled: "O cadastro por e-mail está desabilitado no Supabase.",
                    captcha_failed: "A verificação de segurança falhou. Verifique a configuração de CAPTCHA do projeto.",
                };
                const message = errorMessages[error.code] || "Não foi possível criar a conta. Tente novamente mais tarde.";

                if (import.meta.env.DEV) {
                    console.error("Erro no cadastro:", {
                        code: error.code,
                        status: error.status,
                        message: error.message,
                    });
                    setError(error.code === "over_email_send_rate_limit"
                        ? message
                        : `${message} Detalhe do Supabase: ${error.message} (código: ${error.code || "indisponível"}).`);
                } else {
                    setError(message);
                }
                return;
            }

            setSuccess(data.session
                ? "Conta criada! Entrando no chat..."
                : "Confira seu e-mail para confirmar o cadastro. Se já tem uma conta, entre pela tela de login.");
        } catch {
            setError("Não foi possível conectar. Tente novamente.");
        } finally {
            setLoading(false);
        }
    }

    const inputClass =
        "mt-2 w-full rounded-lg border border-white/15 bg-white/5 px-3 py-3 text-sm text-white placeholder:text-gray-500 transition-colors focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400";

    return (
        <main className="grid min-h-screen bg-black text-white md:grid-cols-2">
            <aside className="flex items-center justify-center px-6 pt-12 pb-4 sm:px-10 md:py-12">
                <div className="w-full max-w-xl">
                    <h2 className="text-6xl leading-none font-medium tracking-tight sm:text-7xl lg:text-8xl xl:text-8xl">
                        Uma boa <span className="text-blue-500">conversa</span> começa aqui.
                    </h2>
                    <p className="mt-6 max-w-sm text-base leading-relaxed text-gray-400">
                        Compartilhe ideias, conheça pessoas e deixe o papo acontecer.
                    </p>
                </div>
            </aside>
            <div className="flex items-center justify-center px-6 py-12 sm:px-10">
            <section aria-labelledby="register-title" className="w-full max-w-sm md:-translate-x-6 lg:-translate-x-15">
                <p className="mb-4 text-sm font-medium tracking-wide text-gray-400">Cadastro</p>
                <h1 id="register-title" className="text-3xl font-medium tracking-tight">
                    Crie sua conta no TáGarela
                </h1>

                <p className="mt-2 text-sm text-gray-400">
                    Cadastre-se para começar a conversar.
                </p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div>
                        <label htmlFor="name" className="text-sm text-gray-300">
                            Nome
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            placeholder="Digite seu nome"
                            maxLength={50}
                            required
                            className={inputClass}
                        />
                    </div>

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
                            required
                            className={inputClass}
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
                            autoComplete="new-password"
                            placeholder="No mínimo 8 caracteres"
                            minLength={8}
                            required
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label htmlFor="confirmPassword" className="text-sm text-gray-300">
                            Confirmar senha
                        </label>
                        <input
                            id="confirmPassword"
                            name="confirmPassword"
                            placeholder="Repita sua senha"
                            type="password"
                            autoComplete="new-password"
                            minLength={8}
                            required
                            className={inputClass}
                        />
                    </div>

                    {error && (
                        <p role="alert" className="text-sm text-red-400">
                            {error}
                        </p>
                    )}

                    {success && (
                        <p role="status" className="text-sm text-green-400">
                            {success}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        aria-busy={loading}
                        className="flex w-full items-center justify-center rounded-lg bg-blue-500 px-4 py-3 text-sm font-medium text-black transition-colors hover:bg-gray-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 disabled:cursor-wait disabled:opacity-60"
                    >
                        {loading ? "Criando conta..." : "Criar conta"}
                    </button>
                </form>
                <p className="mt-8 text-center text-sm text-gray-500">
                    Já tem uma conta?{" "}
                    <button type="button" onClick={onLogin} disabled={loading} className="rounded text-gray-200 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 disabled:opacity-60">
                        Entrar
                    </button>
                </p>
            </section>
            </div>
        </main>
    );
}
