# Mauro Blog - Gestão de BLog Pessoal

Este é o painel de administração (Dashboard) do ecossistema **Mauro Blog**. O projeto foi desenvolvido com **Next.js** e serve como uma plataforma privada para escrever, editar e gerir publicações (blogs). Estes dados são guardados e estruturados para serem posteriormente consumidos de forma pública na secção de Blog do meu **Portfólio**.

---

## 🚀 Funcionalidades Principais

*   **Gestão de Conteúdo (CRUD):** Criação, leitura, edição e eliminação de artigos de blog de forma intuitiva.
*   **Autenticação Robusta:** Sistema de login privado integrado com uma API externa em Node.js.
*   **Segurança Reforçada:** Utilização de **React Server Actions** para garantir que credenciais e tokens sensíveis nunca fiquem expostos no navegador.
*   **Proteção de Rotas:** Middleware nativo do Next.js que barra utilizadores não autenticados diretamente no servidor.

---

## 🛠️ Tecnologias Utilizadas

*   **Framework:** [Next.js (App Router)](https://nextjs.org)
*   **Linguagem:** TypeScript / JavaScript
*   **Estilização:** Tailwind CSS (Interface responsiva e minimalista)
*   **Comunicação & Segurança:** Server Actions (Fluxo híbrido com `useActionState`)
*   **Backend Relacionado:** API independente em Node.js

---

## 🔐 Arquitetura de Segurança & Autenticação

Para garantir o nível profissional do projeto, a autenticação segue o padrão **Híbrido focado no Servidor**:

1.  O formulário de login (Componente de Cliente) recolhe as credenciais e delega o envio para uma **Server Action**.
2.  A Server Action (executada estritamente no servidor) faz o disparo seguro para a **API Node.js**.
3.  Após a validação, a Action intercepta o token gerado e define um **Cookie de Sessão Seguro (`HttpOnly`)**.
4.  O **Middleware** do Next.js intercepta todas as requisições para a rota `/A seguir` e valida a existência do cookie antes de renderizar qualquer página, mitigando ataques XSS (Cross-Site Scripting) e eliminando ecrãs de *loading* desnecessários no cliente.

---

## 📁 Estrutura de Pastas Relevante

```text
├── app/
│   ├── login/
│   │   ├── actions.ts    # Server Action que comunica com a API Node.js
│   │   └── page.tsx       # Interface visual do formulário de login
│   ├── dashboard/
│   │   └── page.tsx       # Painel de gestão dos artigos do blog
│   └── layout.tsx
├── middleware.ts          # Proteção de rotas a nível de servidor
└── README.md
```

---

## ⚙️ Configuração e Instalação

1. **Clonar o repositório:**
   ```bash
   git clone https://https://github.com/MauricioRomao/Blog
   cd Blog
   ```

2. **Instalar as dependências:**
   ```bash
   npm install
   # ou
   yarn install
   # ou
   pnpm install
   ```

3. **Configurar as Variáveis de Ambiente (`.env.local`):**
   Cria um ficheiro na raiz do projeto e define o URL da tua API Node.js:
   ```env
   NEXT_PUBLIC_API_URL=https://o-teu-backend.com
   ```

4. **Iniciar o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```
   Abra [http://localhost:3000](http://localhost:3000) no seu navegador para ver o resultado.
