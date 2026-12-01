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
        "mt-1 w-full rounded-lg border border-gray-600 bg-white-800 p-3 text-white focus:outline-none focus:ring-1 focus:ring-blue-800";

    return (
        <div className="min-h-screen flex items-center bg-black justify-center p-4">
            <div className="w-full max-w-md rounded-xl border border-gray-500 p-11">
                <h1 className="text-3xl text-center font-bold text-white">
                    Crie sua conta no WebChat
                </h1>

                <p className="mt-2 text-center text-gray-400">
                    Cadastre-se para começar a conversar.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div>
                        <label htmlFor="name" className="text-white">
                            Nome
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            autoComplete="name"
                            maxLength={50}
                            required
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="text-white">
                            E-mail
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label htmlFor="password" className="text-white">
                            Senha
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="new-password"
                            minLength={8}
                            required
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label htmlFor="confirmPassword" className="text-white">
                            Confirmar senha
                        </label>
                        <input
                            id="confirmPassword"
                            name="confirmPassword"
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
                        className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700"
                    >
                        {loading ? "Criando conta..." : "Criar conta"}
                    </button>
                </form>
                <p className="mt-6 text-center text-sm text-gray-400">
                    Já tem uma conta?{" "}
                    <button type="button" onClick={onLogin} className="rounded text-blue-400 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400">
                        Entrar
                    </button>
                </p>
            </div>
        </div>
    );
}
