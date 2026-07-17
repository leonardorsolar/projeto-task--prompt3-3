# Roadmap — Listar Tarefas (1 dia)

> Esta funcionalidade estende o módulo `tasks` já existente (setup, banco de dados e ferramentas de formatação já configurados na etapa "Registrar Tarefa"), por isso o roadmap não inclui bloco de Setup/Foundation.

## Bloco 1 — Core do Domínio

- [ ] `TaskRepository.findAll()` — query `SELECT * FROM tarefas` (FR01, BR01, BR02, BR04)
- [ ] `TaskService.listAll()` — chama o repository e retorna a lista (FR01, FR02, BR03)
- [ ] `TaskController.list()` — trata a request e retorna 200 (FR01)
- [ ] Rota `GET /api/v1/tasks` em `TaskRoutes.ts` (FR01)

## Bloco 2 — Qualidade

- [ ] Testes unitários do `TaskService.listAll` — com dados, sem dados, múltiplos registros (AC01, AC02, AC03)
- [ ] Testes de integração do `GET /api/v1/tasks` (AC01, AC02, AC03)
- [ ] Conferir cobertura (≥80% linha, ≥70% branch, 100% function no TaskService)

## Bloco 3 — Documentação e Finalização

- [ ] Documentar rota `GET /api/v1/tasks` no Swagger/OpenAPI
- [ ] Atualizar README, se necessário (nova rota disponível)
- [ ] Revisão final e checklist de entrega — conferir AC01–AC03 contra o implementado
