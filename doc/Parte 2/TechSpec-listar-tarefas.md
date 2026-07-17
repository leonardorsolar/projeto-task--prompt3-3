# TechSpec — Listar Tarefas

## Stack

| Camada | Tecnologia |
|--------|------------|
| Backend | TypeScript + Node.js + Express |
| Banco | PostgreSQL (via Docker) |
| ORM | Sem ORM (driver `pg` direto) |
| Documentação | Swagger/OpenAPI |
| Testes | Jest (unitário) + Supertest (integração) |

> Stack mantida idêntica à do "Registrar Tarefa" — esta funcionalidade estende o módulo `tasks` já existente, sem introduzir novas dependências.

## Arquitetura

Camadas com Repository, reaproveitando o módulo `tasks` já existente:

```
src/
├── modules/
│   └── tasks/
│       ├── TaskController.ts     # + método list()
│       ├── TaskService.ts        # + método listAll()
│       ├── TaskRepository.ts     # + método findAll()
│       ├── TaskModel.ts          # já existente
│       ├── TaskDTO.ts            # já existente
│       ├── TaskRoutes.ts         # + rota GET /
│       └── task.test.ts          # + testes de listagem
├── shared/
│   ├── database/
│   │   └── connection.ts
│   ├── errors/
│   │   └── AppError.ts
│   ├── middlewares/
│   │   └── errorHandler.ts
│   └── config/
│       └── env.ts
├── app.ts
└── server.ts
```

## Backend

### Endpoint

`GET /api/v1/tasks`

### Responses

| Status | Descrição | Body |
|--------|-----------|------|
| 200 | Lista de tarefas (ou lista vazia) | `[ { id, titulo, descricao, responsavel, status, created_at, updated_at }, ... ]` |
| 500 | Falha de conexão/query com o banco | `{ error: { code, message, details, timestamp, path } }` |

### Schema PostgreSQL

Reaproveita a tabela `tarefas` já criada na funcionalidade "Registrar Tarefa" — nenhuma alteração de schema é necessária.

```sql
CREATE TABLE tarefas (
  id            UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo        VARCHAR(255)  NOT NULL,
  descricao     TEXT,
  responsavel   VARCHAR(255)  NOT NULL,
  status        VARCHAR(20)   NOT NULL DEFAULT 'Backlog',
  started_at    TIMESTAMP,
  completed_at  TIMESTAMP,
  created_at    TIMESTAMP     DEFAULT NOW(),
  updated_at    TIMESTAMP     DEFAULT NOW()
);
```

### Lógica do Service

1. `TaskService.listAll()` chama `TaskRepository.findAll()`
2. `TaskRepository.findAll()` executa `SELECT * FROM tarefas`, sem filtro, sem paginação (BR01, BR02)
3. Se não houver registros, retorna array vazio — não é tratado como erro (BR03)
4. Os dados retornados são exatamente os persistidos no banco, sem transformação de negócio (BR04)
5. `TaskController.list()` retorna 200 com o array de tarefas (ou vazio)

### Tratamento de Erros

```
ApplicationException (raiz)
├── DomainException
│   └── (nenhuma nova exceção de domínio nesta funcionalidade — não há validação de entrada)
├── InfrastructureException
│   └── DatabaseException      # falha de conexão/query → 500
```

Formato padrão de erro:

```json
{
  "error": {
    "code": "DATABASE_ERROR",
    "message": "Erro ao consultar tarefas",
    "details": "Falha de conexão com o banco de dados",
    "timestamp": "2026-07-17T10:30:00Z",
    "path": "/api/v1/tasks"
  }
}
```

### Logging

| Camada | O que logar | Nível |
|--------|-------------|-------|
| Controller | Request recebida | INFO |
| Service | Listagem executada (quantidade de tarefas retornadas) | INFO |
| Repository | Erros de banco | ERROR |

## Modelagem do Banco (ER)

```mermaid
erDiagram
  TAREFA {
    uuid id PK
    string titulo
    string descricao
    string responsavel
    string status
    timestamp started_at
    timestamp completed_at
    timestamp created_at
    timestamp updated_at
  }
```

## Diagrama de Classes

```mermaid
classDiagram
    class TaskRoutes {
        +GET /api/v1/tasks
    }
    class TaskController {
        +list(req, res)
    }
    class TaskService {
        +listAll() Task[]
    }
    class TaskRepository {
        +findAll() Task[]
    }
    class Task {
        +uuid id
        +string titulo
        +string descricao
        +string responsavel
        +string status
        +timestamp created_at
        +timestamp updated_at
    }

    TaskRoutes --> TaskController
    TaskController --> TaskService
    TaskService --> TaskRepository
    TaskRepository --> Task
```

## Testes

### Unitários (TaskService.listAll)

- Deve retornar a lista de tarefas quando existem registros no banco (AC01)
- Deve retornar uma lista vazia quando não há tarefas cadastradas (AC02)
- Deve retornar todas as tarefas persistidas, sem aplicar filtro ou paginação (AC03)

### Integração (GET /api/v1/tasks)

- 200 com lista de tarefas contendo id, titulo, descricao, responsavel, status (AC01)
- 200 com array vazio quando o banco não possui tarefas (AC02)
- 200 retornando todas as tarefas cadastradas em cenário com múltiplos registros (AC03)

## Metas de Cobertura

| Métrica | Meta |
|---------|------|
| Line Coverage | ≥ 80% |
| Branch Coverage | ≥ 70% |
| Function Coverage | 100% (TaskService) |
