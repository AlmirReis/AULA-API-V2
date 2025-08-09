# API de Usuários e Transferências

Esta API permite login, registro de usuários, consulta de usuários e transferência de valores, com regras básicas de negócio. O banco de dados é em memória.

## Instalação

1. Instale as dependências:
   ```powershell
   npm install express swagger-ui-express
   ```

2. Inicie o servidor:
   ```powershell
   node server.js
   ```

## Endpoints

- `POST /users/register` — Registro de usuário
- `POST /users/login` — Login de usuário
- `GET /users` — Consulta de usuários
- `POST /transfer` — Transferência de valores
- `GET /api-docs` — Documentação Swagger

## Regras de Negócio
- Login exige usuário e senha
- Não é permitido registrar usuários duplicados
- Transferências para não favorecidos só podem ser feitas se o valor for menor que R$ 5.000,00

## Testes
Para testar a API, utilize ferramentas como Postman, Insomnia ou automação com Supertest.
