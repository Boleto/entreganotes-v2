# 📝 EntregaNotes

Um bloco de notas online minimalista inspirado no Dontpad. Basta digitar qualquer endereço na URL para criar ou acessar uma nota instantaneamente — sem login, sem cadastro, com salvamento automático e sincronização em tempo real na nuvem.

🔗 **Acesse online:** [entreganotes-v2.vercel.app](https://entreganotes-v2.vercel.app)

---

## ✨ Funcionalidades

- **Acesso instantâneo por URL:** acesse `/qualquer-coisa` (ex.: `/reuniao`, `/ideias`, `/compras`) para abrir ou criar uma nota na hora.
- **Salvamento automático:** tudo o que você digita é salvo automaticamente no banco de dados após uma breve pausa (debounce de 600ms).
- **Sincronização em tempo real (Realtime):** alterações feitas em outro dispositivo ou aba aparecem automaticamente na tela via Supabase Realtime, sem precisar atualizar a página (`F5`).
- **Acesso multiplataforma:** abra o mesmo link no computador ou no celular para consultar e editar suas anotações simultaneamente.
- **Sem cadastro:** zero atrito — entrou, escreveu, salvou.

---

## 🛠️ Tecnologias Utilizadas

- **[React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)** — Interface e tipagem estática
- **[Vite](https://vite.dev/)** — Build e ambiente de desenvolvimento ultrarrápido
- **[React Router](https://reactrouter.com/)** — Roteamento dinâmico por URL
- **[Supabase](https://supabase.com/)** — Banco de dados PostgreSQL na nuvem e **Supabase Realtime**
- **[Vercel](https://vercel.com/)** — Hospedagem e deploy contínuo

---

## 🚀 Como rodar localmente

### 1. Clone o repositório
```bash
git clone [https://github.com/Boleto/entreganotes-v2.git](https://github.com/Boleto/entreganotes-v2.git)
cd entreganotes-v2
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure o banco de dados e o Realtime no Supabase
No **SQL Editor** do seu projeto Supabase, crie a tabela `notes`, libere as permissões e ative o Realtime:

```sql
create table if not exists public.notes (
  slug text primary key,
  content text default '',
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

grant select, insert, update, delete on table public.notes to anon, authenticated;

-- Ativa sincronização em tempo real (Realtime)
alter table public.notes replica identity full;
alter publication supabase_realtime add table public.notes;
alter table public.notes disable row level security;
```

### 4. Configure as variáveis de ambiente
Crie um arquivo `.env` na raiz do projeto com as credenciais do seu projeto Supabase:

```env
VITE_SUPABASE_URL=[https://seu-projeto.supabase.co](https://seu-projeto.supabase.co)
VITE_SUPABASE_PUBLISHABLE_KEY=sua-chave-publica-aqui
```

### 5. Inicie o servidor de desenvolvimento
```bash
npm run dev
```

---

## 📦 Deploy

O projeto está configurado para deploy automático na **Vercel**. Basta conectar o repositório e adicionar as variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` em **Settings → Environment Variables**.