# 🐾 Dogs — Rede SociAU

---

## 🚀 Tecnologias e Ecossistema

* **Framework Principal:** [Next.js 16+ (App Router)](https://nextjs.org/)
* **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
* **Estilização & UI:** [Tailwind CSS](https://tailwindcss.com/)
* **Backend-as-a-Service (BaaS):** [Firebase](https://firebase.google.com/)
    * **Firebase Authentication**
    * **Cloud Firestore**
* **SDK de Administração:** `firebase-admin` — Utilizado de forma exclusiva no ambiente de servidor para isolar credenciais e realizar Server-Side Rendering sem conflitos de rede (gRPC).
* **Hospedagem Externa de Mídia:** [API do ImgBB](https://imgbb.com/)

---

## 🏗️ Arquitetura e Padrões de Projeto (Design Patterns)

### 1. Estrutura de Pastas e Rotas (App Router)

```text
src/
├── actions/             # Server Actions (Mutações executadas diretamente no servidor)
├── app/
│   ├── (auth)/         # Grupo público de autenticação (Login/Cadastro com imagem de cobertura)
│   ├── (private)/      # Grupo restrito (Layout protegido por barreira de autenticação)
│   │   └── profile/    # Painel do usuário (Abas reativas: Posts, Estatísticas, Formulário)
│   ├── (public)/       # Grupo aberto (Feed público com Server-Side Rendering)
│   │   └── feed/
│   ├── globals.css     # Diretivas do Tailwind e Tokens de design OKLCH
│   └── layout.tsx      # Estrutura global do HTML (Header e Footer persistentes)
├── components/         # Componentes reutilizáveis de interface (Card, Modal, Forms)
├── hooks/              # Custom Hooks para abstração de lógica reativa (useAuth, useLogout)
├── lib/                # Arquivos de configuração e inicialização de SDKs (Singletons)
└── types/              # Arquivos de definição de tipos e contratos de dados (.ts)

```


---

## ⚙️ Instalação e Execução Local

1. **Clone o Repositório:**
```bash
git clone https://github.com/Andre-06/conpec-dogs.git
cd conpec-dogs

```

2. **Instale as Dependências do Ecossistema:**
```bash
npm install

```

3. **Configure o arquivo de variáveis:**
   Crie o arquivo `.env.local` na raiz do projeto e insira os blocos de chaves configurados na seção correspondente deste guia.
4. **Execute o Ambiente de Desenvolvimento:**
```bash
npm run dev

```

5. **Acesse a Aplicação:**
   Abra o navegador e acesse [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000).
   