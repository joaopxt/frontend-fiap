# FIAP TechBlog - Front-end

Este é o projeto de front-end para o **Tech Challenge (Fase 3)** da FIAP. A aplicação consiste em um blog moderno e interativo, construído com foco em uma experiência do usuário premium, responsividade e alta performance.

A interface conta com o tema **Cyber-Dark & Glassmorphism**, integrando elementos visuais translúcidos com efeitos luminosos em neon e micro-interações fluidas.

---

## 🚀 Tecnologias Utilizadas

- **React 19** (com **Vite** para build super rápida)
- **TypeScript** (garantindo tipagem estática e segurança)
- **Styled Components** (estilização CSS-in-JS dinâmica e escopada)
- **React Router DOM v6** (gerenciamento de rotas SPA)
- **Axios** (cliente HTTP para consumo das APIs REST)
- **Lucide React** (biblioteca de ícones minimalistas e modernos)

---

## ✨ Funcionalidades Principais

- 🌌 **Tema Cyber-Dark & Glassmorphism:** Cores escuras profundas contrastadas com efeitos neon violeta e ciano de 60fps.
- 🔍 **Filtro em Tempo Real:** Campo de busca responsivo na página inicial capaz de filtrar posts por título, autor ou resumo sem recarregar a tela.
- ⏱️ **Cálculo de Leitura:** Indicador dinâmico de tempo estimado de leitura (minutos) de cada artigo.
- 💬 **Discussão Interativa:** Seção de comentários simples integrada diretamente abaixo dos artigos.
- 🔒 **Área do Professor (Autenticação):** Integração com fluxo JWT de autenticação (`POST /auth/login`) e persistência do estado de login global via `AuthContext`. As rotas de criação, edição e administração só são acessíveis com usuário autenticado.
- 🔌 **Integração REST com o Back-End:** Todo o conteúdo é consumido diretamente da API NestJS (`backend-fiap`) via Axios — listagem, leitura, criação, edição e exclusão de posts, além de comentários. A busca usa o endpoint server-side `GET /posts?search=`.

---

## 📂 Estrutura de Pastas

```text
src/
├── @types/            # Tipagens globais e suporte ao Styled Components
├── assets/            # Ativos estáticos e imagens
├── components/        # Componentes compartilhados (Navbar, Button, Card, etc.)
├── context/           # Estado global de autenticação (AuthContext)
├── pages/             # Páginas da aplicação (Home, PostDetail, Login, etc.)
├── services/          # Conexão HTTP (Axios), tipos e chamadas REST à API
└── styles/            # Configurações do Design System (theme, GlobalStyle)
```

---

## ⚙️ Pré-requisitos

Para rodar o projeto localmente, certifique-se de possuir instalado em sua máquina:

- **Node.js** (versão 18 ou superior recomendada)
- Gerenciador de pacotes **npm** ou **yarn**
- O **back-end** (`backend-fiap`, NestJS) em execução. Por padrão o front-end aponta para `http://localhost:3000`; ajuste com a variável `VITE_API_URL` em um arquivo `.env` (veja `.env.example`).

---

## 🏃 Como Rodar o Projeto

Siga os passos abaixo para iniciar a aplicação em ambiente de desenvolvimento:

### 1. Clonar ou Acessar a pasta do projeto
Navegue até a pasta raiz onde o projeto foi descompactado ou clonado:
```bash
cd frontend-fiap
```

### 2. Instalar as Dependências
Instale todos os pacotes necessários especificados no `package.json`:
```bash
npm install
```

### 3. Executar o Servidor de Desenvolvimento
Inicie o servidor local do Vite:
```bash
npm run dev
```

O terminal exibirá a URL local (geralmente `http://localhost:5173`). Abra esse endereço no seu navegador de preferência para explorar a aplicação.

---

## 🔒 Acesso Restrito (Área do Professor)

Para acessar as rotas de gerenciamento:
1. Clique no botão **"Sou Professor"** na barra de navegação superior.
2. Autentique-se com um usuário de professor. O back-end já vem com usuários semeados (*seed*):

   | Usuário      | Senha     |
   | ------------ | --------- |
   | `professor`  | `fiap123` |
   | `teste`      | `teste`   |

O login chama `POST /auth/login`, armazena o JWT em `localStorage` e o envia automaticamente no header `Authorization: Bearer <token>` em todas as requisições protegidas.
