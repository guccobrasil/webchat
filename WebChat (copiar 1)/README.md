# 💬 Realtime WebChat with React & Supabase

Un aplicativo de chat em tempo real moderno, responsivo e modular construído com **React**, **Tailwind CSS** e **Supabase**.

Este projeto conta com autenticação OAuth (Google), persistência de mensagens em banco de dados PostgreSQL com retenção automática, sincronização em tempo real via *Postgres Changes*, canal de *Broadcast* para indicador de digitação e gerenciamento de presença de usuários online.

---

## 🚀 Funcionalidades

- 🔒 **Autenticação Segura**: Login social via Google OAuth integrado com Supabase Auth.
- ⚡ **Mensagens em Tempo Real**: Atualizações instantâneas via `postgres_changes` do Supabase Realtime.
- 📱 **Interface Moderna & Responsiva**: Styled com Tailwind CSS e suporte completo a avatares e formatadores de data/hora.
- 🧹 **Gerenciamento Automático de Banco de Dados**:
  - **Limite por Sessão**: Novos usuários recebem apenas as últimas **25 mensagens** para carregamento rápido e foco no contexto atual.
  - **Trigger de Autolimpeza no PostgreSQL**: Mantém automaticamente apenas as últimas **150 mensagens** salvas no banco de dados, prevenindo acúmulo desnecessário de dados.
- ✍️ **Indicador de Digitação ("Digitando...")**: Notificação instantânea efêmera utilizando o canal *Broadcast* do Supabase (sem persistir rascunhos no banco).
- 👥 **Presença Online & Sessões Únicas**:
  - Contador e indicador de usuários ativos na sala.
  - Prevenção de sessões duplicadas (desconecta a sessão mais antiga caso a mesma conta seja aberta em outra aba/dispositivo).

---

## 📂 Estrutura do Projeto

O projeto adota uma arquitetura limpa e desacoplada, separando responsabilidades entre componentes de interface, lógica de negócios e gerenciamento de estado:

```text
src/
├── components/          # Componentes visuais isolados
│   ├── ChatHeader.jsx   # Cabeçalho com dados da sessão e usuários online
│   ├── ChatMessage.jsx  # Renderização individual de mensagens (usuário/sistema)
│   ├── ChatInput.jsx    # Formulário de entrada com indicador "digitando..."
│   └── LoginScreen.jsx  # Tela inicial de autenticação
├── hooks/               # Custom Hooks
│   └── useChat.js       # Regras de negócio, Supabase Realtime, Auth e Presença
├── services/            # Configurações de clientes externos
│   └── supabaseCliente.js
├── App.jsx              # Componente container principal
└── main.jsx             # Ponto de entrada da aplicação React
```

---

## 🛠️ Tecnologias Utilizadas

- **Frontend**: [React.js](https://react.dev/), [Tailwind CSS](https://tailwindcss.com/)
- **Backend as a Service (BaaS)**: [Supabase](https://supabase.com/)
  - Supabase Database (PostgreSQL)
  - Supabase Auth (OAuth Google)
  - Supabase Realtime (Postgres Changes, Broadcast & Presence)

---

## 🗄️ Configuração do Banco de Dados (Supabase SQL Script)

Para rodar a aplicação, execute o script SQL abaixo no **SQL Editor** do seu projeto no Supabase. Ele zera a estrutura prévia e configura a tabela `messages`, permissões (RLS e GRANT) e o gatilho de autolimpeza.

```sql
-- 1. LIMPEZA INICIAL
drop trigger if exists trigger_limit_messages on messages;
drop function if exists limit_messages_count();
drop table if exists messages;

-- 2. CRIAÇÃO DA TABELA MESSAGES
create table messages (
  id uuid default gen_random_uuid() primary key,
  content text not null,
  user_email text not null,
  user_name text not null,
  avatar text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- 3. TRIGGER DE AUTOLIMPEZA (Mantém no máximo 150 mensagens no banco)
create or replace function limit_messages_count()
returns trigger as $$
begin
  delete from messages
  where id not in (
    select id from messages
    order by created_at desc
    limit 150
  );
  return new;
end;
$$ language plpgsql;

create trigger trigger_limit_messages
  after insert on messages
  for each statement
  execute function limit_messages_count();

-- 4. SEGURANÇA E PERMISSÕES (GRANT + RLS)
grant select, insert, update, delete on public.messages to authenticated;

alter table messages enable row level security;

create policy "Permitir leitura para autenticados" 
  on messages for select 
  to authenticated 
  using (true);

create policy "Permitir inserção para autenticados" 
  on messages for insert 
  to authenticated 
  with check (true);
```

> ⚠️ **Importante**: Após rodar o SQL, navegue até o painel do Supabase em **Database > Replication** (ou **Publications**) e certifique-se de ativar a replicação Realtime para a tabela `messages`.

---

## 🔧 Como Executar Localmente

### Pré-requisitos
- **Node.js** (v18 ou superior)
- Conta no **Supabase** com um projeto configurado

### Passo a Passo

1. **Clonar o repositório:**
   ```bash
   git clone https://github.com/seu-usuario/webchat-supabase.git
   cd webchat-supabase
   ```

2. **Instalar as dependências:**
   ```bash
   npm install
   ```

3. **Configurar as Variáveis de Ambiente:**
   Crie um arquivo `.env.local` na raiz do projeto com as chaves do seu projeto Supabase:
   ```env
   VITE_SUPABASE_URL=https://seu-projeto.supabase.co
   VITE_SUPABASE_ANON_KEY=sua-chave-anonima-aqui
   ```

4. **Configurar o Supabase Client:**
   No seu arquivo `src/supabaseCliente.js`, certifique-se de que a inicialização está utilizando as variáveis de ambiente:
   ```javascript
   import { createClient } from '@supabase/supabase-js';

   const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
   const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

   export const supabase = createClient(supabaseUrl, supabaseAnonKey);
   ```

5. **Executar a aplicação:**
   ```bash
   npm run dev
   ```

Acesse `http://localhost:5173` no seu navegador.

---

## 🤝 Contribuição

Contribuições são super bem-vindas! Se quiser propor melhorias, adicionar suporte a envio de arquivos/imagens ou criar múltiplas salas de chat:

1. Faça um Fork do projeto.
2. Crie uma Branch para sua funcionalidade (`git checkout -b feature/NovaFuncionalidade`).
3. Faça o Commit das alterações (`git commit -m 'Adiciona NovaFuncionalidade'`).
4. Faça o Push para a Branch (`git push origin feature/NovaFuncionalidade`).
5. Abra um Pull Request.

---

## 📜 Licença

Este projeto está sob a licença [MIT](LICENSE).