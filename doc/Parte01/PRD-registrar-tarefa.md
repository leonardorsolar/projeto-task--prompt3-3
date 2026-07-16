# PRD — Registrar Tarefa

## Informações do Projeto

| Campo | Valor |
|---|---|
| Produto | Sistema de Gestão de Tarefas (aplicação interna) |
| Tipo | Backend apenas (API REST) |
| Prazo | 1 dia |
| Nível | Sênior (avançado) |

## Problema

A equipe não tem um jeito centralizado de registrar novas tarefas com prioridade e prazo — hoje o registro é disperso/não estruturado. Todos os envolvidos no fluxo de trabalho são impactados.

## Objetivo

Qualquer membro da equipe consegue registrar uma nova tarefa informando título, descrição, responsável e status inicial. A tarefa é persistida no banco e pode ser consultada/confirmada via API.

## Escopo

### In Scope

- Endpoint para criar tarefa
- Validação dos campos
- Persistência no banco
- Testes
- Documentação (Swagger/OpenAPI)

### Out of Scope

- Edição, listagem e filtragem de tarefas
- Frontend / interface web
- Autenticação e notificações
- Transição de status (A fazer → Fazendo → Teste → Feito) e cálculo de tempo de produção — planejado para etapa futura

## Functional Requirements

| ID | Prioridade | Descrição |
|----|------------|-----------|
| FR01 | shall | O sistema deve permitir que um membro da equipe registre uma nova tarefa informando título, descrição (tarefa) e responsável |
| FR02 | shall | O sistema deve criar a tarefa com status inicial "Backlog" automaticamente |
| FR03 | shall | O sistema deve persistir a tarefa no banco de dados |
| FR04 | shall | O sistema deve retornar confirmação com os dados da tarefa criada |

## Business Rules

| ID | Regra |
|----|-------|
| BR01 | Título é obrigatório |
| BR02 | Responsável é obrigatório |
| BR03 | Não há restrição de unicidade de título — pode existir mais de uma tarefa com o mesmo título |
| BR04 | Cada tarefa recebe um ID único gerado pelo sistema |
| BR05 | O campo "responsável" é texto livre nesta etapa (sem vínculo com cadastro de usuários/autenticação) |

## Acceptance Criteria

| ID | Cenário (Given/When/Then) |
|----|-----------------------------|
| AC01 | Dado título e responsável válidos, quando o usuário submete o registro, então o sistema retorna 201 com id, título, tarefa (descrição), responsável e status "Backlog" |
| AC02 | Dado que o título não foi informado, quando o usuário submete o registro, então o sistema retorna 400 indicando que o campo título é obrigatório |
| AC03 | Dado que o responsável não foi informado, quando o usuário submete o registro, então o sistema retorna 400 indicando que o campo responsável é obrigatório |
| AC04 | Dado um registro válido, quando a tarefa é criada, então ela recebe um ID único gerado automaticamente pelo sistema |
| AC05 | Dado um registro válido, quando a tarefa é criada, então o status inicial é sempre "Backlog", independentemente do que for enviado na requisição |

## Definition of Done

- Endpoint de registrar tarefa implementado, documentado (Swagger/Postman) e testável
- Testes unitários e de integração cobrindo todos os ACs (AC01–AC05)
- Código revisado seguindo os padrões de código definidos no projeto

## Diagrama de Fluxo

```mermaid
flowchart TD
    A[Início] --> B[Usuário preenche dados: título, tarefa, responsável]
    B --> C{Dados válidos?}
    C -->|Não| D[Exibe erro de validação - 400]
    D --> B
    C -->|Sim| E[Persiste tarefa com status Backlog]
    E --> F[Retorna 201 com dados da tarefa]
    F --> G[Fim]
```
