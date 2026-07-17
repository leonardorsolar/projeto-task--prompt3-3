# Relatório — Listar Tarefas

## Resumo da Implementação

Implementação da funcionalidade **Listar Tarefas** estendendo o módulo `tasks` existente. Novo endpoint `GET /api/v1/tasks` que retorna todas as tarefas persistidas no banco (id, título, descrição, responsável, status, created_at, updated_at), incluindo cenário de lista vazia.

## Checklist (Sprints-listar-tarefas.md)

### Bloco 1 — Core do Domínio

- [x] `TaskRepository.findAll()` — query `SELECT * FROM tarefas` (FR01, BR01, BR02, BR04)
- [x] `TaskService.listAll()` — chama o repository e retorna a lista (FR01, FR02, BR03)
- [x] `TaskController.list()` — trata a request e retorna 200 (FR01)
- [x] Rota `GET /api/v1/tasks` em `TaskRoutes.ts` (FR01)

### Bloco 2 — Qualidade

- [x] Testes unitários do `TaskService.listAll` — com dados, sem dados, múltiplos registros (AC01, AC02, AC03)
- [x] Testes de integração do `GET /api/v1/tasks` (AC01, AC02, AC03)
- [x] Cobertura TaskService: 100% statements, 100% branches, 100% functions, 100% lines

### Bloco 3 — Documentação e Finalização

- [x] Documentação rota `GET /api/v1/tasks` no Swagger/OpenAPI
- [x] Revisão final e checklist de entrega — AC01–AC03 validados

## Arquivos Modificados

| Arquivo | Mudança |
|---------|---------|
| `src/modules/tasks/TaskRepository.ts` | Adicionado método `findAll()` com query `SELECT * FROM tarefas` |
| `src/modules/tasks/TaskService.ts` | Adicionado método `listAll()` que chama repository e mapeia para `TaskResponseDTO[]` |
| `src/modules/tasks/TaskController.ts` | Adicionado método `list` com tratamento de request/response (200) e logging |
| `src/modules/tasks/TaskRoutes.ts` | Adicionada rota `router.get('/tasks', taskController.list)` |
| `src/modules/tasks/task.test.ts` | Adicionados 3 testes unitários para `listAll` (AC01, AC02, AC03) |
| `src/modules/tasks/task.integration.test.ts` | Adicionados 3 testes de integração para `GET /api/v1/tasks` (AC01, AC02, AC03) |
| `src/shared/docs/swagger.json` | Adicionada documentação OpenAPI para `GET /api/v1/tasks` |

## Arquivos Criados

Nenhum. Toda implementação reutilizou o módulo `tasks` existente.

## Comandos Executados

```bash
npm run lint        # OK — sem erros
npm test            # OK — 20/20 testes passaram
npm run build       # OK — compilação TypeScript sem erros
npm run test:coverage  # TaskService: 100% em todas as métricas
```

## Decisões Técnicas

1. **Sem novas dependências** — reutilizou `pg`, `express`, `Jest`, `Supertest` já existentes
2. **Padrão existente preservado** — Repository/Service/Controller/Routes com injeção via container
3. **Logging padronizado** — Controller loga request recebida, Service loga quantidade de tarefas retornadas
4. **Tratamento de erros** — `DatabaseException` (500) para falhas de banco via `next(error)` no controller
5. **Sem paginação/filtro** — conforme BR01/BR02, retorna tudo de uma vez

## Pendências

Nenhuma pendência para esta funcionalidade. O escopo definido no PRD e TechSpec foi totalmente implementado.

## Passo a Passo para Testar

### Pré-requisitos

```bash
docker compose up -d          # PostgreSQL rodando
npm run dev                   # API em http://localhost:3000
```

### 1. Listar com base vazia (AC02)

```bash
curl http://localhost:3000/api/v1/tasks
# Esperado: 200 com []
```

### 2. Criar uma tarefa (pré-condição)

```bash
curl -X POST http://localhost:3000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Configurar ambiente","descricao":"Setup inicial","responsavel":"Ana"}'
# Esperado: 201 com a tarefa criada
```

### 3. Listar novamente (AC01)

```bash
curl http://localhost:3000/api/v1/tasks
# Esperado: 200 com array contendo 1 tarefa com id, titulo, descricao, responsavel, status
```

### 4. Criar 2 tarefas adicionais

```bash
curl -X POST http://localhost:3000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Escrever testes","responsavel":"Bruno"}'

curl -X POST http://localhost:3000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Revisar PR","responsavel":"Carla"}'
```

### 5. Listar todas (AC03)

```bash
curl http://localhost:3000/api/v1/tasks
# Esperado: 200 com array contendo as 3 tarefas, sem filtro nem paginação
```

### Swagger

Acesse: http://localhost:3000/api-docs — rota `GET /api/v1/tasks` documentada.
