# TechSpec — Registrar Tarefa

## Stack

| Camada | Tecnologia |
|--------|------------|
| Backend | TypeScript + Node.js + Express |
| Banco | PostgreSQL (via Docker) |
| ORM | Sem ORM (driver `pg` direto) |
| Documentação | Swagger/OpenAPI |
| Testes | Jest (unitário) + Supertest (integração) |

## Arquitetura

Camadas com Repository, organizada modularmente por feature:

```
src/
├── modules/
│   └── tasks/
│       ├── TaskController.ts     # Recebe requests, chama o service
│       ├── TaskService.ts        # Lógica de negócio (BR01-BR05)
│       ├── TaskRepository.ts     # Acesso a dados (queries pg)
│       ├── TaskModel.ts          # Entidade / tipo Task
│       ├── TaskDTO.ts            # Data Transfer Objects
│       ├── TaskRoutes.ts         # Rotas do módulo
│       └── task.test.ts
├── shared/
│   ├── database/
│   │   └── connection.ts         # Pool de conexão PostgreSQL
│   ├── errors/
│   │   └── AppError.ts           # Hierarquia de exceções
│   ├── middlewares/
│   │   └── errorHandler.ts       # Middleware global de erros
│   └── config/
│       └── env.ts
├── app.ts
└── server.ts
```

## Backend

### Endpoint

`POST /api/v1/tasks`

### Request Body

```json
{
  "titulo": "string",
  "descricao": "string",
  "responsavel": "string"
}
```

### Responses

| Status | Descrição | Body |
|--------|-----------|------|
| 201 | Tarefa criada | `{ id, titulo, descricao, responsavel, status, created_at, updated_at }` |
| 400 | Dados inválidos | `{ error: { code, message, details, timestamp, path } }` |

### Schema PostgreSQL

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

> `status` aceita: Backlog, A fazer, Fazendo, Teste, Feito. Nesta etapa a tarefa é sempre criada com "Backlog". `started_at` e `completed_at` ficam nulos no registro e serão preenchidos em etapa futura, quando a lógica de transição de status for implementada.

### Lógica do Service

1. Validar campos obrigatórios (`titulo`, `responsavel`) — BR01, BR02
2. Ignorar qualquer `status` recebido na requisição — status sempre inicia como "Backlog" (AC05)
3. Persistir via `TaskRepository`, deixando `started_at`/`completed_at` nulos
4. Retornar `{ id, titulo, descricao, responsavel, status, created_at, updated_at }`

### Tratamento de Erros

```
ApplicationException (raiz)
├── DomainException
│   └── InvalidDataException   # título/responsável ausente → 400
├── InfrastructureException
│   └── DatabaseException      # falha de conexão/query → 500
```

Formato padrão de erro:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Título é obrigatório",
    "details": "O campo titulo não foi informado",
    "timestamp": "2026-07-16T10:30:00Z",
    "path": "/api/v1/tasks"
  }
}
```

### Logging

| Camada | O que logar | Nível |
|--------|-------------|-------|
| Controller | Request recebida | INFO |
| Controller | Erros de validação | WARNING |
| Service | Tarefa criada com sucesso | INFO |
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

## Testes

### Unitários (TaskService)

- Deve criar tarefa com dados válidos (título, responsável)
- Deve lançar InvalidDataException quando título não informado (BR01)
- Deve lançar InvalidDataException quando responsável não informado (BR02)
- Deve sempre definir status "Backlog" na criação, ignorando valor enviado (AC05)
- Deve gerar ID único para cada tarefa criada (BR04)

### Integração (POST /api/v1/tasks)

- 201 com body correto para dados válidos (AC01)
- 400 quando título ausente (AC02)
- 400 quando responsável ausente (AC03)
- Cada requisição válida gera um ID diferente (AC04)

## Metas de Cobertura

| Métrica | Meta |
|---------|------|
| Line Coverage | ≥ 80% |
| Branch Coverage | ≥ 70% |
| Function Coverage | 100% (TaskService) |
