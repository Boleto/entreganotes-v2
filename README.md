# 📝 EntregaNotes

Um bloco de notas online minimalista inspirado no Dontpad. Basta digitar qualquer endereço na URL para criar ou acessar uma nota instantaneamente — sem login, sem cadastro e com salvamento automático na nuvem.

🔗 **Acesse online:** [entreganotes-v2.vercel.app](https://entreganotes-v2.vercel.app)

---

## ✨ Funcionalidades

- **Acesso instantâneo por URL:** acesse `/qualquer-coisa` (ex.: `/reuniao`, `/ideias`, `/compras`) para abrir ou criar uma nota na hora.
- **Salvamento automático:** tudo o que você digita é salvo automaticamente no banco de dados após uma breve pausa (debounce).
- **Acesso multiplataforma:** abra o mesmo link no computador ou no celular para consultar e editar suas anotações.
- **Sem cadastro:** zero atrito — entrou, escreveu, salvou.

---

## 🛠️ Tecnologias Utilizadas

- **[React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)** — Interface e tipagem estática
- **[Vite](https://vite.dev/)** — Build e ambiente de desenvolvimento ultrarrápido
- **[React Router](https://reactrouter.com/)** — Roteamento dinâmico por URL
- **[Supabase](https://supabase.com/)** — Banco de dados PostgreSQL na nuvem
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

### 3. Configure o banco de dados no Supabase
No **SQL Editor** do seu projeto Supabase, crie a tabela `notes` e libere as permissões necessárias:

```sql
create table if not exists public.notes (
  slug text primary key,
  content text default '',
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

grant select, insert, update, delete on table public.notes to anon, authenticated;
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