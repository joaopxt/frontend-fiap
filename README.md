# FIAP TechBlog - Front-end

Este é o projeto de front-end para o **Tech Challenge (Fase 3)** da FIAP. A aplicação consiste em um blog moderno e interativo, construído com foco em uma experiência do usuário premium, responsividade e alta performance.

A interface conta com o tema **Cyber-Dark & Glassmorphism**, integrando elementos visuais translúcidos com efeitos luminosos em neon e micro-interações fluidas.

---

## 🚀 Tecnologias Utilizadas

- **React 18** (com **Vite** para build super rápida)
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
- 🔒 **Área do Professor (Autenticação):** Integração com fluxo JWT de autenticação (/auth/login) e persistência do estado de login global via `AuthContext`.
- 🔌 **Fallback Automático e Inteligente:** O serviço HTTP tenta consumir a API do backend local (`http://localhost:3000`). Caso o backend não esteja ativo, a aplicação **ativa de forma transparente o fallback para localStorage** com dados simulados (*Mock Data*), permitindo navegar e adicionar comentários perfeitamente mesmo sem servidor externo!

---

## 📂 Estrutura de Pastas

```text
src/
├── @types/            # Tipagens globais e suporte ao Styled Components
├── assets/            # Ativos estáticos e imagens
├── components/        # Componentes compartilhados (Navbar, Button, Card, etc.)
├── context/           # Estado global de autenticação (AuthContext)
├── pages/             # Páginas da aplicação (Home, PostDetail, Login, etc.)
├── services/          # Conexão HTTP (Axios) e lógica de fallback local
└── styles/            # Configurações do Design System (theme, GlobalStyle)
```

---

## ⚙️ Pré-requisitos

Para rodar o projeto localmente, certifique-se de possuir instalado em sua máquina:

- **Node.js** (versão 18 ou superior recomendada)
- Gerenciador de pacotes **npm** ou **yarn**

---

## 🏃 Como Rodar o Projeto

Siga os passos abaixo para iniciar a aplicação em ambiente de desenvolvimento:

### 1. Clonar ou Acessar a pasta do projeto
Navegue até a pasta raiz onde o projeto foi descompactado ou clonado:
```bash
cd c:/Users/joao.peixoto/Documents/estudo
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
2. Utilize o endpoint de autenticação `/auth/login`. Caso seu backend local esteja desativado, o formulário utilizará o mecanismo de fallback e concederá acesso para fins de teste.
