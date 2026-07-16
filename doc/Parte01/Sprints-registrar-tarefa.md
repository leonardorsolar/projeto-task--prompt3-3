# Roadmap — Registrar Tarefa (1 dia)

## Bloco 1 — Setup e Foundation

- [x] Configurar ambiente (Node.js, TypeScript)
- [x] Docker Compose com PostgreSQL
- [x] Estrutura de pastas conforme arquitetura (modules/tasks + shared/)
- [x] Conexão com o banco (pool `pg`)
- [x] ESLint + Prettier

## Bloco 2 — Core do Domínio

- [x] Script SQL de criação da tabela `tarefas`
- [x] `TaskModel.ts`
- [x] `TaskDTO.ts`
- [x] `TaskRepository.ts`
- [x] `TaskService.ts` (validações BR01–BR05, status sempre "Backlog")
- [x] `TaskController.ts`
- [x] `TaskRoutes.ts`
- [x] Hierarquia de exceções (`AppError`, `InvalidDataException`, `DatabaseException`)
- [x] Middleware global de tratamento de erros

## Bloco 3 — Qualidade

- [ ] Testes unitários do `TaskService` (cobrindo AC01–AC05)
- [ ] Testes de integração do `POST /api/v1/tasks`
- [ ] Conferir cobertura (≥80% linha, ≥70% branch, 100% function no TaskService)

## Bloco 4 — Documentação e Finalização

- [ ] Documentar endpoint no Swagger/OpenAPI
- [ ] README (instalação, execução, variáveis de ambiente, Docker Compose)
- [ ] Revisão final e checklist de entrega
