# Sistema de Gestão de Tarefas - API REST

API backend para registro e gestão de tarefas da equipe.

## Visão Geral

Sistema interno que permite que membros da equipe registrem novas tarefas com título, descrição e responsável. A tarefa é persistida no banco PostgreSQL com status inicial "Backlog".

## Stack

| Camada | Tecnologia |
|--------|------------|
| Backend | TypeScript + Node.js + Express |
| Banco | PostgreSQL (via Docker) |
| ORM | Sem ORM (driver `pg` direto) |
| Documentação | Swagger/OpenAPI |
| Testes | Jest (unitário) + Supertest (integração) |

## Pré-requisitos

- Node.js 18+
- npm
- Docker e Docker Compose

## Instalação

### 1. Clonar o repositório

```bash
git clone <repositorio>
cd sistema-gestao-tarefas
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar variáveis de ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

Edite o arquivo `.env` conforme necessário:

```env
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=gestao_tarefas

# Application Configuration
PORT=3000
NODE_ENV=development

# Pool Configuration
DB_POOL_MIN=2
DB_POOL_MAX=10
```

## Execução

### 1. Iniciar PostgreSQL via Docker

```bash
docker compose up -d
```

### 2. Iniciar a aplicação

#### Desenvolvimento (com hot-reload)

```bash
npm run dev
```

#### Produção

```bash
npm run build
npm start
```

### 3. Verificar se está funcionando

```bash
curl http://localhost:3000/health
```

Resposta esperada:

```json
{
  "status": "ok",
  "timestamp": "2026-07-16T10:30:00.000Z"
}
```

## Variáveis de Ambiente

| Variável | Descrição | Padrão |
|----------|-----------|--------|
| `DB_HOST` | Host do PostgreSQL | `localhost` |
| `DB_PORT` | Porta do PostgreSQL | `5432` |
| `DB_USER` | Usuário do PostgreSQL | `postgres` |
| `DB_PASSWORD` | Senha do PostgreSQL | `postgres` |
| `DB_NAME` | Nome do banco de dados | `gestao_tarefas` |
| `PORT` | Porta da aplicação | `3000` |
| `NODE_ENV` | Ambiente (development/production) | `development` |
| `DB_POOL_MIN` | Mínimo de conexões no pool | `2` |
| `DB_POOL_MAX` | Máximo de conexões no pool | `10` |

## Docker Compose

O projeto utiliza Docker Compose para gerenciar o PostgreSQL:

```bash
# Iniciar containers
docker compose up -d

# Parar containers
docker compose down

# Ver logs
docker compose logs -f postgres

# Acessar psql
docker compose exec postgres psql -U postgres -d gestao_tarefas
```

## API

### Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| `POST` | `/api/v1/tasks` | Criar nova tarefa |
| `GET` | `/health` | Health check |

### Documentação Swagger

Acesse a documentação interativa em:

```
http://localhost:3000/api-docs
```

### Criar Tarefa

**Requisição:**

```bash
curl -X POST http://localhost:3000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Configurar ambiente CI",
    "descricao": "Configurar pipeline de build",
    "responsavel": "Leonardo"
  }'
```

**Resposta (201):**

```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "titulo": "Configurar ambiente CI",
  "descricao": "Configurar pipeline de build",
  "responsavel": "Leonardo",
  "status": "Backlog",
  "created_at": "2026-07-16T10:30:00.000Z",
  "updated_at": "2026-07-16T10:30:00.000Z"
}
```

**Erro (400):**

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "titulo é obrigatório",
    "details": "O campo titulo não foi informado",
    "timestamp": "2026-07-16T10:30:00.000Z",
    "path": "/api/v1/tasks"
  }
}
```

## Testes

### Executar todos os testes

```bash
npm test
```

### Executar testes com cobertura

```bash
npm run test:coverage
```

### Executar testes unitários

```bash
npm test -- --testPathPattern=task.test.ts
```

### Executar testes de integração

```bash
npm test -- --testPathPattern=task.integration.test.ts
```

## Desenvolvimento

### Comandos úteis

```bash
# Build
npm run build

# Lint
npm run lint

# Lint com correção
npm run lint:fix

# Formatar código
npm run format
```

### Estrutura do Projeto

```
src/
├── modules/
│   └── tasks/
│       ├── TaskController.ts     # Recebe requests, chama o service
│       ├── TaskService.ts        # Lógica de negócio
│       ├── TaskRepository.ts     # Acesso a dados
│       ├── TaskModel.ts          # Entidade / tipo Task
│       ├── TaskDTO.ts            # Data Transfer Objects
│       ├── TaskRoutes.ts         # Rotas do módulo
│       ├── task.test.ts          # Testes unitários
│       └── task.integration.test.ts # Testes de integração
├── shared/
│   ├── database/
│   │   └── connection.ts         # Pool de conexão PostgreSQL
│   ├── errors/
│   │   └── AppError.ts           # Hierarquia de exceções
│   ├── middlewares/
│   │   └── errorHandler.ts       # Middleware global de erros
│   ├── config/
│   │   └── env.ts                # Configuração de variáveis
│   ├── container/
│   │   ├── index.ts              # Export do container
│   │   └── task.container.ts     # Injeção de dependências
│   └── docs/
│       └── swagger.json          # Documentação Swagger
├── app.ts
└── server.ts
```

## Licença

Projeto interno - Uso restrito à equipe.
