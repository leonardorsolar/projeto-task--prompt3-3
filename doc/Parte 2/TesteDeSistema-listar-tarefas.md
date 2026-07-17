# Teste de Sistema

## Funcionalidade
Listar Tarefas

## Objetivo
Validar que qualquer membro da equipe consegue consultar, via API, a lista de tarefas persistidas no banco (id, título, descrição, responsável e status), incluindo o cenário de base vazia e o de múltiplos registros, sem filtro ou paginação.

## Pré-requisitos
- API já em execução, banco PostgreSQL disponível e acessível (`docker compose up` já realizado previamente)
- Nenhum dado inicial (seed) — a base de tarefas parte vazia
- Endpoint `POST /api/v1/tasks` (da funcionalidade "Registrar Tarefa") disponível, usado apenas para preparar massa de dados durante o teste

## Passo a Passo

1. Com a base vazia, fazer `GET /api/v1/tasks`
2. Fazer `POST /api/v1/tasks` com `{ "titulo": "Configurar ambiente", "descricao": "Setup inicial", "responsavel": "Ana" }`
3. Fazer `GET /api/v1/tasks` novamente
4. Fazer `POST /api/v1/tasks` mais duas vezes, com títulos/responsáveis diferentes (ex.: "Escrever testes" / "Bruno" e "Revisar PR" / "Carla")
5. Fazer `GET /api/v1/tasks` novamente

## Resultado Esperado

- **Passo 1 (AC02)**: retorna `200` com array vazio `[]`
- **Passo 2**: retorna `201` com a tarefa criada, status "Backlog" (pré-condição, não é AC desta funcionalidade)
- **Passo 3 (AC01)**: retorna `200` com array contendo exatamente 1 tarefa, com os campos `id`, `titulo`, `descricao`, `responsavel` e `status`
- **Passo 4**: retorna `201` para cada criação (pré-condição)
- **Passo 5 (AC03)**: retorna `200` com array contendo as 3 tarefas cadastradas, sem nenhum filtro ou paginação aplicada — todas presentes na resposta

## Observações
- Os passos de `POST` servem apenas para preparar o cenário (a base parte vazia e não há seed); a criação de tarefas não é objeto de teste desta funcionalidade — já validada no Teste de Sistema de "Registrar Tarefa"
- Fora do escopo desta funcionalidade, portanto não testado aqui: edição/exclusão de tarefas, filtragem, paginação, autenticação e transição de status
