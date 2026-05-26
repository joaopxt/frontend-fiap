export interface Post {
  id: string;
  title: string;
  author: string;
  description: string;
  content: string;
  createdAt: string;
  imageUrl: string;
}

export interface BlogComment {
  id: string;
  postId: string;
  author: string;
  content: string;
  createdAt: string;
}

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    title: 'Explorando o Futuro do Desenvolvimento Web com React 19',
    author: 'Prof. Alexandre Silva',
    description: 'Uma análise profunda das novas APIs do React 19, incluindo Server Actions, o novo compilador e hooks nativos como useActionState.',
    content: `O React 19 está trazendo algumas das mudanças mais significativas e empolgantes no ecossistema do desenvolvimento front-end nos últimos anos. Com foco em simplificar a manipulação de dados assíncronos e otimizar o desempenho de renderização de forma automática, a nova versão marca um divisor de águas.

### O Novo Compilador do React (React Compiler)
Historicamente, evitar re-renderizações desnecessárias exigia que os desenvolvedores usassem hooks como \`useMemo\`, \`useCallback\` e a função \`memo\`. O novo compilador realiza essa otimização de maneira totalmente estática durante a compilação do código. Isso significa menos código boilerplate e uma experiência de desenvolvimento extremamente simplificada.

### Server Actions e Gerenciamento de Formulários
A introdução de Server Actions nos permite executar funções do lado do servidor diretamente de elementos client-side. Juntamente com isso, novos hooks como \`useActionState\` simplificam o controle de carregamento, sucesso e tratamento de erros em submissões de formulários, reduzindo drasticamente o estado manual necessário.

### Hooks de Suporte
- **useActionState**: Perfeito para gerenciar estados de transição assíncrona.
- **useFormStatus**: Acesso direto ao estado do formulário pai em componentes filhos.
- **use**: Uma API unificada para resolver Promises e Context em tempo de renderização.

O React 19 redefine como construímos aplicações interativas e de alta performance, pavimentando um caminho brilhante para o desenvolvimento web moderno.`,
    createdAt: '2026-05-20T10:30:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: '2',
    title: 'Introdução ao Node.js com TypeScript e Express',
    author: 'Prof. Roberto Santos',
    description: 'Aprenda a construir APIs robustas e escaláveis utilizando TypeScript com Express no Node.js, adotando boas práticas e tipagem forte.',
    content: `Desenvolver no back-end com Node.js é extremamente ágil, mas à medida que as aplicações crescem, a ausência de tipagem estática pode se tornar um desafio de manutenção. É aqui que entra o TypeScript, agregando segurança de tipos e melhorando significativamente a produtividade.

### Configuração Inicial
Para começar um projeto Express com TypeScript, precisamos configurar nossa estrutura base e instalar as dependências necessárias, como as definições de tipo de dados do Express (\`@types/express\`) e o compilador do TypeScript (\`typescript\`).

### Criando o Servidor Base
Com poucas linhas de código, podemos criar uma API robusta:

\`\`\`typescript
import express, { Request, Response } from 'express';

const app = express();
app.use(express.json());

app.get('/health', (req: Request, res: Response) => {
  return res.json({ status: 'ok' });
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
\`\`\`

### Benefícios da Arquitetura
A utilização de TypeScript no back-end garante um acoplamento mais seguro entre seus payloads de entrada e os validadores de rotas, reduzindo drasticamente a quantidade de erros em ambiente de produção.`,
    createdAt: '2026-05-18T14:15:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80',
  },
  {
    id: '3',
    title: 'Dominando CSS Grid e Flexbox para Layouts Futuristas',
    author: 'Profa. Mariana Costa',
    description: 'Descubra como combinar Flexbox e CSS Grid para projetar interfaces ultra-responsivas com designs modernos e layouts assimétricos.',
    content: `Projetar layouts modernos e dinâmicos para a web moderna exige controle absoluto sobre a disposição dos elementos. Embora o Flexbox seja fantástico para layouts unidimensionais (linhas ou colunas), o CSS Grid brilha ao estruturar interfaces bidimensionais complexas.

### Quando Usar Flexbox?
O Flexbox é ideal para:
1. Alinhamento de itens individuais em uma barra de navegação.
2. Centralização absoluta de componentes.
3. Distribuição simples de conteúdo ao longo de uma direção.

### Quando Usar CSS Grid?
O Grid é a escolha perfeita para:
1. Grids de cards de conteúdo responsivos.
2. Layouts complexos de painéis administrativos.
3. Posicionamento sobreposto ou assimétrico de elementos.

### Combinando Ambos para Efeitos Premium
Ao aninhar contêineres Flexbox dentro de células do CSS Grid, conseguimos construir interfaces complexas, responsivas e visualmente deslumbrantes que mantêm uma estabilidade perfeita sob qualquer resolução.`,
    createdAt: '2026-05-15T09:00:00Z',
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80',
  }
];

export const INITIAL_COMMENTS: BlogComment[] = [
  {
    id: 'c1',
    postId: '1',
    author: 'Lucas Oliveira',
    content: 'Excelente artigo! O novo React Compiler vai economizar muito tempo que antes gastávamos ajustando dependências de useCallback.',
    createdAt: '2026-05-21T11:00:00Z',
  },
  {
    id: 'c2',
    postId: '1',
    author: 'Gabriela Lima',
    content: 'Estou muito empolgada para testar os Server Actions no meu projeto final. Muito boa a explicação!',
    createdAt: '2026-05-22T15:30:00Z',
  },
  {
    id: 'c3',
    postId: '2',
    author: 'Pedro Henrique',
    content: 'TypeScript no back-end é um caminho sem volta. A segurança que ele dá ao construir as APIs é fantástica.',
    createdAt: '2026-05-19T10:00:00Z',
  }
];
