# PRD — Listar Tarefas

## Informações do Projeto

| Campo | Valor |
|---|---|
| Produto | Sistema de Gestão de Tarefas (aplicação interna) |
| Tipo | Backend apenas (API REST) |
| Prazo | 1 dia |
| Nível | Sênior (avançado) |

## Problema

O sistema hoje só possui a rota de criar tarefa; não existe nenhuma rota para listar as tarefas já registradas no banco. Todos os envolvidos no fluxo de trabalho são impactados.

## Objetivo

Qualquer membro da equipe consegue consultar a lista de tarefas persistidas no banco, via API, vendo os dados de cada uma (id, título, descrição, responsável e status).

## Escopo

### In Scope

- Endpoint para listar todas as tarefas
- Retorno dos dados persistidos no banco (id, título, descrição, responsável, status)
- Testes
- Documentação (Swagger/OpenAPI)

### Out of Scope

- Edição e exclusão de tarefas
- Filtragem e busca por parâmetros (status, responsável, etc.)
- Paginação
- Frontend / interface web
- Autenticação e notificações
- Transição de status (A fazer → Fazendo → Teste → Feito) e cálculo de tempo de produção — etapa futura

## Functional Requirements

| ID | Prioridade | Descrição |
|----|------------|-----------|
| FR01 | shall | O sistema deve permitir que um membro da equipe liste todas as tarefas registradas |
| FR02 | shall | O sistema deve retornar, para cada tarefa, id, título, descrição, responsável e status |
| FR03 | shall | O sistema deve retornar uma lista vazia quando não houver tarefas cadastradas |

## Business Rules

| ID | Regra |
|----|-------|
| BR01 | A listagem retorna todas as tarefas existentes no banco, sem filtro |
| BR02 | Não há paginação nesta etapa — todas as tarefas são retornadas de uma vez |
| BR03 | A ausência de tarefas cadastradas não é um erro — retorna lista vazia |
| BR04 | Os dados retornados refletem exatamente o que está persistido no banco (sem transformação de negócio) |

## Acceptance Criteria

| ID | Cenário (Given/When/Then) |
|----|-----------------------------|
| AC01 | Dado que existem tarefas cadastradas no banco, quando o usuário solicita a listagem, então o sistema retorna 200 com a lista de tarefas, cada uma contendo id, título, descrição, responsável e status |
| AC02 | Dado que não existem tarefas cadastradas no banco, quando o usuário solicita a listagem, então o sistema retorna 200 com uma lista vazia |
| AC03 | Dado que existem múltiplas tarefas cadastradas, quando o usuário solicita a listagem, então todas as tarefas são retornadas, sem filtro ou paginação |

## Definition of Done

- Endpoint de listar tarefas implementado, documentado (Swagger/Postman) e testável
- Testes unitários e de integração cobrindo todos os ACs (AC01–AC03)
- Código revisado seguindo os padrões de código definidos no projeto

## Diagrama de Fluxo

```mermaid
flowchart TD
    A[Início] --> B[Usuário solicita listagem de tarefas]
    B --> C[Sistema consulta tarefas no banco]
    C --> D{Existem tarefas cadastradas?}
    D -->|Sim| E[Retorna 200 com lista de tarefas]
    D -->|Não| F[Retorna 200 com lista vazia]
    E --> G[Fim]
    F --> G[Fim]
```
