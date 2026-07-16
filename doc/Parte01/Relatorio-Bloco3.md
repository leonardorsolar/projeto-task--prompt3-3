# Relatório — Bloco 3: Qualidade

## Resumo

O Bloco 3 — Qualidade foi implementado com sucesso. Todos os testes unitários e de integração foram criados, cobrindo todos os cenários de aceitação (AC01–AC05) definidos no PRD. A meta de cobertura para o TaskService foi atingida com 100% em todas as métricas.

## Checklist das Tarefas Concluídas

- [x] Testes unitários do `TaskService` (cobrindo AC01–AC05)
- [x] Testes de integração do `POST /api/v1/tasks`
- [x] Conferir cobertura (≥80% linha, ≥70% branch, 100% function no TaskService)

## Arquivos Criados

| Arquivo | Descrição |
|---------|-----------|
| `src/modules/tasks/task.test.ts` | Testes unitários do TaskService |
| `src/modules/tasks/task.integration.test.ts` | Testes de integração do POST /api/v1/tasks |

## Arquivos Modificados

| Arquivo | Alteração |
|---------|-----------|
| `jest.config.ts` | Adicionado threshold de cobertura para TaskService |
| `doc/Parte01/Sprints-registrar-tarefa.md` | Marcadas tarefas do Bloco 3 como concluídas |

## Comandos Executados

```bash
# Executar testes unitários
npm test -- --testPathPattern=task.test.ts

# Executar testes de integração
npm test -- --testPathPattern=task.integration.test.ts

# Executar todos os testes com cobertura
npm run test:coverage
```

## Resultados dos Testes

### Testes Unitários (TaskService)

```
PASS src/modules/tasks/task.test.ts
  TaskService
    createTask
      ✓ Deve criar tarefa com dados válidos (AC01)
      ✓ Deve lançar InvalidDataException quando título não informado (BR01/AC02)
      ✓ Deve lançar InvalidDataException quando responsável não informado (BR02/AC03)
      ✓ Deve sempre definir status "Backlog" na criação, ignorando valor enviado (AC05)
      ✓ Deve gerar ID único para cada tarefa criada (BR04/AC04)
      ✓ Deve trimar strings de titulo e responsavel
      ✓ Deve aceitar descricao opcional

Test Suites: 1 passed, 1 total
Tests:       7 passed, 7 total
```

### Testes de Integração (POST /api/v1/tasks)

```
PASS src/modules/tasks/task.integration.test.ts
  POST /api/v1/tasks
    ✓ Deve retornar 201 com body correto para dados válidos (AC01)
    ✓ Deve retornar 400 quando título ausente (AC02)
    ✓ Deve retornar 400 quando responsável ausente (AC03)
    ✓ Deve retornar IDs diferentes para cada requisição válida (AC04)
    ✓ Deve ignorar status enviado e sempre criar com "Backlog" (AC05)
    ✓ Deve retornar 400 quando titulo e responsavel estão vazios
    ✓ Deve retornar 400 quando body está vazio

Test Suites: 1 passed, 1 total
Tests:       7 passed, 7 total
```

## Cobertura de Código

### TaskService.ts

| Métrica | Meta | Resultado |
|---------|------|-----------|
| Statements | ≥ 80% | ✅ 100% |
| Branches | ≥ 70% | ✅ 100% |
| Functions | 100% | ✅ 100% |
| Lines | ≥ 80% | ✅ 100% |

## Decisões Técnicas Tomadas

1. **Mock do TaskRepository**: Utilizado `jest.mock()` para isolar o TaskService dos testes de integração com banco de dados
2. **App de Teste**: Criada instância separada do Express para testes de integração, sem depender do container de dependências
3. **Cobertura por Arquivo**: Configurado threshold específico para `TaskService.ts` conforme TechSpec
4. **Cenários de Teste**: Implementados todos os cenários do PRD (AC01–AC05) tanto nos testes unitários quanto de integração

## Cenários Testados

### Unitários (TaskService)

| Cenário | AC | Status |
|---------|-----|--------|
| Criar tarefa com dados válidos | AC01 | ✅ |
| Lançar exceção quando título ausente | AC02 | ✅ |
| Lançar exceção quando responsável ausente | AC03 | ✅ |
| Gerar ID único para cada tarefa | AC04 | ✅ |
| Status sempre "Backlog" | AC05 | ✅ |

### Integração (POST /api/v1/tasks)

| Cenário | AC | Status |
|---------|-----|--------|
| Retornar 201 com dados corretos | AC01 | ✅ |
| Retornar 400 quando título ausente | AC02 | ✅ |
| Retornar 400 quando responsável ausente | AC03 | ✅ |
| Retornar IDs diferentes | AC04 | ✅ |
| Ignorar status enviado | AC05 | ✅ |

## Pendências para o Próximo Bloco

### Bloco 4 — Documentação e Finalização

- [ ] Documentar endpoint no Swagger/OpenAPI
- [ ] README (instalação, execução, variáveis de ambiente, Docker Compose)
- [ ] Revisão final e checklist de entrega

## Passo a Passo para Testar a Aplicação

### 1. Executar todos os testes
```bash
npm test
```

### 2. Executar testes com cobertura
```bash
npm run test:coverage
```

### 3. Executar testes unitários apenas
```bash
npm test -- --testPathPattern=task.test.ts
```

### 4. Executar testes de integração apenas
```bash
npm test -- --testPathPattern=task.integration.test.ts
```

### 5. Verificar cobertura do TaskService
```bash
npm run test:coverage -- --collectCoverageFrom='src/modules/tasks/TaskService.ts'
```

## Status

✅ **Bloco 3 concluído com sucesso**

Todos os itens do checklist foram implementados e marcados como concluídos no documento de Sprints.
