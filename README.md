# Coqueiro 360

Projeto React criado com:

- [React](https://react.dev/) (via Vite)
- [Styled Components](https://styled-components.com/) para estilização
- [React Router](https://reactrouter.com/) para navegação entre páginas

## Páginas

- `/` — Início
- `/sobre` — Sobre
- `/servicos` — Serviços e perguntas frequentes
- `/contato` — Contato (com validação de formulário)

## Como executar

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Testes

```bash
npm run test
```

Os testes usam [Vitest](https://vitest.dev/) e cobrem a validação do formulário de contato (`src/utils/validateContact.js`).

## Lint

```bash
npm run lint
```

O arquivo `vercel.json` redireciona todas as rotas para `index.html`, para que a navegação do React Router funcione após o deploy na Vercel.
