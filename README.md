# Developer Web

Projeto React criado com:

- [React](https://react.dev/) (via Vite)
- [Styled Components](https://styled-components.com/) para estilização
- [React Router](https://reactrouter.com/) para navegação entre páginas

## Páginas

- `/` — Início
- `/sobre` — Sobre
- `/servicos` — Serviços e perguntas frequentes
- `/contato` — Demonstração de formulário com validação local

O formulário **não envia nem armazena mensagens**. Antes de usá-lo para contato real, configure um serviço de envio e adapte a interface para informar o resultado real da operação.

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
