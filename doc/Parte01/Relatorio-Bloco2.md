# Relatório — Bloco 2: Core do Domínio

## Resumo

O Bloco 2 — Core do Domínio já estava totalmente implementado desde o Bloco 1. Todos os componentes necessários para o funcionamento do endpoint `POST /api/v1/tasks` foram criados seguindo a arquitetura modular definida na TechSpec.

## Checklist das Tarefas Concluídas

- [x] Script SQL de criação da tabela `tarefas`
- [x] `TaskModel.ts`
- [x] `TaskDTO.ts`
- [x] `TaskRepository.ts`
- [x] `TaskService.ts` (validações BR01–BR05, status sempre "Backlog")
- [x] `TaskController.ts`
- [x] `TaskRoutes.ts`
- [x] Hierarquia de exceções (`AppError`, `InvalidDataException`, `DatabaseException`)
- [x] Middleware global de tratamento de erros

## Arquivos Criados/Modificados

### Arquivos do Bloco 2 (já existentes)

| Arquivo | Descrição |
|---------|-----------|
| `sql/init.sql` | Script SQL com CREATE TABLE e índices |
| `src/modules/tasks/TaskModel.ts` | Interface Task e tipo TaskStatus |
| `src/modules/tasks/TaskDTO.ts` | CreateTaskDTO e TaskResponseDTO |
| `src/modules/tasks/TaskRepository.ts` | Acesso a dados com queries pg |
| `src/modules/tasks/TaskService.ts` | Lógica de negócio com validações |
| `src/modules/tasks/TaskController.ts` | Recebe requests, chama o service |
| `src/modules/tasks/TaskRoutes.ts` | Rotas do módulo |
| `src/shared/errors/AppError.ts` | Hierarquia de exceções |
| `src/shared/middlewares/errorHandler.ts` | Middleware global de erros |

### Arquivos Modificados Nesta Sessão

| Arquivo | Alteração |
|---------|-----------|
| `doc/Parte01/Sprints-registrar-tarefa.md` | Marcadas tarefas do Bloco 2 como concluídas |

## Comandos Executados

```bash
# Verificar compilação TypeScript
npx tsc --noEmit

# Resultado: ✅ Sem erros
```

## Decisões Técnicas Tomadas

1. **Arquitetura Modular**: Seguindo a TechSpec, toda a lógica de domínio está organizada em `src/modules/tasks/`
2. **Separação de Camadas**: Controller → Service → Repository
3. **Tratamento de Erros**: Hierarquia completa de exceções conforme especificado
4. **Validações**: Implementadas no Service conforme BR01 e BR02
5. **Status Fixo**: Tarefa sempre criada com status "Backlog" conforme AC05

## Implementação Detalhada

### TaskModel.ts
- Interface `Task` com todos os campos do schema PostgreSQL
- Tipo `TaskStatus` com valores: Backlog, A fazer, Fazendo, Teste, Feito

### TaskDTO.ts
- `CreateTaskDTO`: titulo (obrigatório), descricao (opcional), responsavel (obrigatório)
- `TaskResponseDTO`: id, titulo, descricao, responsavel, status, created_at, updated_at

### TaskRepository.ts
- Método `create()`: INSERT com RETURNING *
- Método `findById()`: SELECT por UUID
- Tratamento de erros com DatabaseException

### TaskService.ts
- Método `createTask()`: Valida campos obrigatórios, persiste via Repository
- Validação de titulo (BR01) e responsavel (BR02)
- Status sempre "Backlog" (AC05)
- Trim em strings para evitar espaços extras

### TaskController.ts
- Método `create()`: Extrai DTO do request, chama Service, retorna 201
- Logging de requests e respostas
- Tratamento de erros via next()

### TaskRoutes.ts
- Rota `POST /tasks` mapeada para TaskController.create

### AppError.ts
- `ApplicationException`: Classe raiz abstrata
- `DomainException`: Erros de domínio (400)
- `InvalidDataException`: Campos obrigatórios ausentes
- `InfrastructureException`: Erros de infraestrutura (500)
- `DatabaseException`: Erros de banco de dados

### errorHandler.ts
- Middleware global que captura erros
- Retorna formato padrão conforme TechSpec

## Pendências para o Próximo Bloco

### Bloco 3 — Qualidade
- [ ] Testes unitários do `TaskService` (cobrindo AC01–AC05)
- [ ] Testes de integração do `POST /api/v1/tasks`
- [ ] Conferir cobertura (≥80% linha, ≥70% branch, 100% function no TaskService)

### Bloco 4 — Documentação e Finalização
- [ ] Documentar endpoint no Swagger/OpenAPI
- [ ] README (instalação, execução, variáveis de ambiente, Docker Compose)
- [ ] Revisão final e checklist de entrega

## Passo a Passo para Testar a Aplicação

### 1. Instalar dependências
```bash
npm install
```

### 2. Subir PostgreSQL
```bash
docker compose up -d
```

### 3. Verificar se o banco está rodando
```bash
docker compose exec postgres psql -U postgres -d gestao_tarefas -c "\dt"
```

### 4. Compilar e iniciar a aplicação
```bash
npm run build && npm start
```

### 5. Testar o endpoint de criação de tarefa
```bash
curl -X POST http://localhost:3000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Configurar ambiente CI",
    "descricao": "Configurar pipeline de build",
    "responsavel": "Leonardo"
  }'
```

**Resposta esperada (201):**
```json
{
  "id": "uuid-aqui",
  "titulo": "Configurar ambiente CI",
  "descricao": "Configurar pipeline de build",
  "responsavel": "Leonardo",
  "status": "Backlog",
  "created_at": "2026-07-16T...",
  "updated_at": "2026-07-16T..."
}
```

### 6. Testar validação - título ausente
```bash
curl -X POST http://localhost:3000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "descricao": "Teste",
    "responsavel": "Leonardo"
  }'
```

**Resposta esperada (400):**
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "titulo é obrigatório",
    "details": "O campo titulo não foi informado",
    "timestamp": "2026-07-16T...",
    "path": "/api/v1/tasks"
  }
}
```

### 7. Testar validação - responsável ausente
```bash
curl -X POST http://localhost:3000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{
    "titulo": "Teste"
  }'
```

**Resposta esperada (400):**
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "responsavel é obrigatório",
    "details": "O campo responsavel não foi informado",
    "timestamp": "2026-07-16T...",
    "path": "/api/v1/tasks"
  }
}
```

### 8. Verificar health check
```bash
curl http://localhost:3000/health
```

**Resposta esperada:**
```json
{
  "status": "ok",
  "timestamp": "2026-07-16T..."
}
```

## Status

✅ **Bloco 2 concluído com sucesso**

Todos os itens do checklist foram implementados e marcados como concluídos no documento de Sprints.
