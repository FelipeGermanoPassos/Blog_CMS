# Blog CMS - Next.js

Um blog moderno e completo construído com Next.js 14, TypeScript e Tailwind CSS. Sistema baseado em arquivos Markdown com geração estática (SSG).

## 🚀 Funcionalidades

- ✅ **Listagem de Posts** - Grid responsivo com paginação
- ✅ **Páginas de Artigos** - Renderização de Markdown com syntax highlighting
- ✅ **Sistema de Tags** - Filtragem por categorias
- ✅ **SEO Otimizado** - Meta tags, Open Graph, sitemap e robots.txt
- ✅ **SSG (Static Site Generation)** - Páginas geradas em build time
- ✅ **Paginação** - Suporte a navegação entre páginas
- ✅ **Responsivo** - Design mobile-first com Tailwind CSS
- ✅ **Markdown** - Suporte completo a Markdown com front-matter
- ✅ **Syntax Highlighting** - Destaque de código com highlight.js

## 📋 Pré-requisitos

- Node.js 18+
- npm ou yarn

## 🔧 Instalação

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build

# Iniciar produção
npm start
```

O projeto estará disponível em `http://localhost:3000`

## 📁 Estrutura do Projeto

```
Blog_CMS/
├── content/
│   └── posts/              # Arquivos Markdown dos posts
│       ├── post-1.md
│       └── post-2.md
├── src/
│   ├── app/
│   │   ├── blog/
│   │   │   └── [slug]/     # Páginas de artigos individuais
│   │   ├── page/
│   │   │   └── [page]/     # Paginação
│   │   ├── tag/
│   │   │   └── [tag]/      # Páginas de tags
│   │   ├── layout.tsx      # Layout principal
│   │   ├── page.tsx        # Página inicial
│   │   ├── sitemap.ts      # Sitemap XML
│   │   └── robots.ts       # Robots.txt
│   ├── components/
│   │   ├── PostCard.tsx    # Card de post
│   │   ├── Pagination.tsx  # Componente de paginação
│   │   └── MarkdownRenderer.tsx
│   ├── lib/
│   │   └── posts.ts        # Utilitários para posts
│   └── types/
│       └── post.ts         # TypeScript types
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.js
```

## 📝 Criando Posts

Crie arquivos `.md` na pasta `content/posts/` com front-matter:

```markdown
---
title: "Título do Post"
date: "2025-11-17"
excerpt: "Breve descrição do post"
author: "Nome do Autor"
tags: ["Tag1", "Tag2"]
coverImage: "https://url-da-imagem.jpg"
---

# Conteúdo do Post

Escreva seu conteúdo aqui usando Markdown...
```

### Front-matter Obrigatório

- `title`: Título do post
- `date`: Data no formato YYYY-MM-DD
- `excerpt`: Resumo do post
- `author`: Nome do autor
- `tags`: Array de tags

### Front-matter Opcional

- `coverImage`: URL da imagem de capa

## 🎨 Customização

### Cores e Tema

Edite `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      primary: '#3B82F6',
      secondary: '#8B5CF6',
    },
  },
},
```

### Posts por Página

Em `src/lib/posts.ts`, altere o valor em `getPaginatedPosts()`:

```typescript
export function getPaginatedPosts(page: number = 1, postsPerPage: number = 6);
```

### SEO

Edite metadados em `src/app/layout.tsx` e `src/app/sitemap.ts`

## 🔍 SEO Features

- ✅ Meta tags dinâmicas por página
- ✅ Open Graph tags para redes sociais
- ✅ Twitter Cards
- ✅ Sitemap XML automático
- ✅ Robots.txt configurável
- ✅ URLs amigáveis
- ✅ Schema markup (JSON-LD)

## 🚀 Deploy

### Vercel (Recomendado)

```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Build Manual

```bash
npm run build
npm start
```

## 🛠️ Tecnologias

- **Next.js 14** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Gray Matter** - Parser de front-matter
- **React Markdown** - Renderização de Markdown
- **Highlight.js** - Syntax highlighting

## 📖 Recursos Adicionais

- Suporte a GFM (GitHub Flavored Markdown)
- Tabelas, listas de tarefas, etc
- Cálculo automático de tempo de leitura
- Breadcrumbs
- Navegação entre posts

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se livre para abrir issues e pull requests.

## 📄 Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

## 👨‍💻 Autor

Desenvolvido com ❤️ usando Next.js

---

**Dica**: Adicione mais posts na pasta `content/posts/` e eles aparecerão automaticamente no blog!
