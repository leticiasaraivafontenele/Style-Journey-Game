# Backend - Style Journey Game

API REST para o jogo educacional Style Journey, focado no aprendizado de CSS3.

## 🏗️ Arquitetura

Arquitetura em camadas com Express + Sequelize (PostgreSQL):

- **Routes**: registram endpoints e encadeiam middlewares (autenticação, autorização, validação)
- **Controllers**: traduzem HTTP ↔ service (finos, sem regra de negócio)
- **Services**: regras de negócio; lançam `AppError` com o status HTTP adequado
- **Repositories**: acesso ao banco via Sequelize
- **Models**: entidades do Sequelize
- **Schemas**: validação e normalização de entrada com [zod](https://zod.dev)
- **Middlewares**: autenticação JWT, autorização, validação e tratamento central de erros

## 🚀 Configuração e Execução

### Pré-requisitos

- Node.js 20 (veja `.nvmrc`)
- PostgreSQL 12+

### Instalação

```bash
npm install
cp .env.example .env   # edite com suas configurações
```

### Executar

```bash
npm run dev         # desenvolvimento (hot reload com nodemon + tsx)
npm run typecheck   # checagem de tipos
npm run build       # compila TypeScript → dist/
npm start           # produção (requer build)
```

### Variáveis de ambiente

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT` | Conexão com o PostgreSQL | `cssjourney_db`, `postgres`, `postgres`, `localhost`, `5432` |
| `ACCESS_SECRET_KEY`, `REFRESH_SECRET_KEY` | Segredos do JWT (**obrigatórios em produção**) | fallback inseguro só em desenvolvimento |
| `PORT` | Porta do servidor | `5000` |
| `NODE_ENV` | `development` ou `production` | `development` |
| `CORS_ORIGIN` | Origem do front-end autorizada | `http://localhost:5173` |
| `GEMINI_API_KEY`, `GEMINI_MODEL`, `GEMINI_TIMEOUT_MS` | Avaliação das respostas por IA | — , `gemini-2.5-flash`, `120000` |

## 🗄️ Banco de Dados

```bash
psql -U postgres -c "CREATE DATABASE cssjourney_db;"
```

As tabelas são criadas pelo Sequelize ao iniciar. Fora de produção é usado `sync({ alter: true })`, que também ajusta o schema automaticamente.

### Limpeza de constraints duplicadas (bancos antigos)

Versões anteriores declaravam `unique: true` nas colunas, o que fazia o `sync({ alter: true })` criar uma constraint `UNIQUE` nova a cada restart (`Users_username_key1`, `Users_username_key2`, ...), inclusive uma indevida em `password`. Agora a unicidade de `username` e `email` usa os índices nomeados `users_username_unique` e `users_email_unique`. Para remover as constraints antigas de um banco existente, inicie o backend uma vez e rode:

```bash
psql -U postgres -d cssjourney_db -f scripts/drop-duplicate-user-constraints.sql
```

## 📡 Endpoints da API

Todas as rotas têm o prefixo `/api`. Erros retornam `{ "message": string }` (em pt-BR, exibível ao jogador, definidas em `src/locale/pt-BR.ts`); erros de validação (400) incluem também `errors: [{ field, message }]`.

### Autenticação

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| POST | `/register` | Cadastra usuário (`username`, `email`, `password`, `avatarId?`) | ❌ |
| POST | `/login` | Login com **e-mail e senha** | ❌ |
| POST | `/refreshtoken` | Gera novo access token a partir do cookie `refreshToken` | cookie |
| POST | `/logout` | Invalida o refresh token e limpa o cookie | ❌ |

### Usuários

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| GET | `/users/:id` | Dados do usuário | ✅ próprio usuário |
| PUT | `/users/:id` | Atualiza `username`, `email`, `password`, `avatarId`, `level` | ✅ próprio usuário |
| DELETE | `/users/:id` | Exclui o usuário e seus níveis | ✅ próprio usuário |

### Níveis concluídos

| Método | Endpoint | Descrição | Auth |
|--------|----------|-----------|------|
| POST | `/levels` | Salva a solução de um nível (`level`, `userSolution`) | ✅ |
| POST | `/levels/evaluate` | Avalia a solução com IA e salva (`level`, `userSolution`, `challenge`) | ✅ |
| GET | `/levels/user/:idUser` | Níveis concluídos do usuário | ✅ próprio usuário |
| GET | `/levels/user/:idUser/level/:level` | Um nível específico do usuário | ✅ próprio usuário |
| PUT | `/levels/:id` | Atualiza a solução de um registro | ✅ dono do registro |
| DELETE | `/levels/:id` | Exclui um registro | ✅ dono do registro |

Nas rotas de níveis, o dono do registro é sempre o usuário do token; um `idUser` enviado no body é ignorado.

### Exemplos

**Cadastro:**
```bash
curl -X POST http://localhost:5000/api/register \
  -H "Content-Type: application/json" \
  -d '{ "username": "johndoe", "email": "john@example.com", "password": "secure123" }'
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{ "email": "john@example.com", "password": "secure123" }'
```

Resposta:
```json
{
  "message": "Login realizado com sucesso!",
  "userData": { "userId": 1, "username": "johndoe", "email": "john@example.com", "avatarId": 1, "level": 0, "accessToken": "..." }
}
```

## 🔒 Segurança

- Login por e-mail (normalizado para minúsculas) e senha; e-mail inexistente e senha errada retornam a mesma resposta (`401`), evitando enumeração de contas
- Senhas com bcrypt (salt rounds: 10)
- JWT com o id do usuário no `sub`: access token de 120 min (header `Authorization: Bearer <token>`), refresh token de 7 dias em cookie `httpOnly` (`secure` em produção, `sameSite=lax`)
- O refresh token é salvo no banco e invalidado no logout
- Access token ausente → `401`; inválido/expirado → `403` (o front usa o `403` para renovar o token)
- Usuários só acessam os próprios dados e níveis (`403` caso contrário)
- Toda entrada é validada com zod antes de chegar aos controllers

## 📁 Estrutura de Diretórios

```
backend/
├── scripts/
│   ├── kill-port.sh                          # libera uma porta ocupada
│   └── drop-duplicate-user-constraints.sql   # limpeza de bancos antigos
└── src/
    ├── index.ts         # bootstrap: banco, servidor e graceful shutdown
    ├── app.ts           # configuração do Express (CORS, JSON, cookies, rotas, erros)
    ├── config/env.ts    # leitura centralizada das variáveis de ambiente
    ├── db/              # instância e conexão do Sequelize
    ├── model/           # models e associações
    ├── repository/      # acesso ao banco
    ├── service/         # regras de negócio (inclui avaliação por IA)
    ├── controller/      # handlers HTTP
    ├── route/           # definição das rotas
    ├── schema/          # schemas zod de entrada
    ├── middleware/      # authenticate, authorizeSelf, validate, errorHandler
    ├── errors/          # AppError
    ├── locale/          # mensagens da API em pt-BR (objeto `messages` em pt-BR.ts) e helper `format`
    ├── utils/           # JWT, asyncHandler, DTO de usuário
    └── types/           # extensões de tipos do Express
```

## 🤝 Adicionando funcionalidades

1. **Model** → entidade no Sequelize (`src/model`) e associações em `model/index.ts`
2. **Repository** → métodos de acesso ao banco
3. **Schema** → validação zod da entrada
4. **Service** → regra de negócio, lançando `AppError(status, messages.<grupo>.<chave>)` nos erros esperados
5. **Locale** → novas mensagens vão no objeto `messages` de `src/locale/pt-BR.ts` (use `format()` para valores como `{field}` ou `{min}`)
6. **Controller** → handler fino que chama o service
7. **Route** → registra o endpoint com `authenticate`, `validate(...)` e `asyncHandler(...)`

## 📄 Licença

Este projeto é parte de um TCC (Trabalho de Conclusão de Curso).
