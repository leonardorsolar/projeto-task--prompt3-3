# Teste de Sistema

## Funcionalidade

Registrar Tarefa

## Objetivo

Validar que um membro da equipe consegue registrar uma nova tarefa via API, informando título, descrição e responsável, e que a tarefa é persistida com status inicial "Backlog".

## Pré-requisitos

- `docker compose up -d` (sobe o container PostgreSQL)
- `npm install`
- Variáveis de ambiente configuradas (`.env` com dados de conexão do banco)
- `npm run dev` (ou equivalente) para subir a API
- Nenhum dado inicial necessário — tabela `tarefas` vazia

## Passo a Passo

1. Enviar requisição `POST /api/v1/tasks` com body válido:
   ```json
   { "titulo": "Configurar ambiente CI", "descricao": "Configurar pipeline de build", "responsavel": "Leonardo" }
   ```
2. Verificar o status code e o body da resposta.
3. Repetir o envio com o mesmo `titulo` (deve ser aceito novamente — BR03).
4. Enviar requisição sem o campo `titulo` e verificar a resposta de erro.
5. Enviar requisição sem o campo `responsavel` e verificar a resposta de erro.
6. Enviar requisição informando um `status` diferente de "Backlog" no body e conferir que o sistema ignora esse valor.
7. Consultar diretamente no banco (ou repetir o passo 1) para confirmar que cada tarefa possui um `id` único.

## Resultado Esperado

- Passo 1–2: retorno `201 Created` com `id`, `titulo`, `descricao`, `responsavel`, `status: "Backlog"`, `created_at` e `updated_at`
- Passo 3: uma segunda tarefa é criada normalmente, com `id` diferente da primeira, mesmo com título repetido
- Passo 4–5: retorno `400 Bad Request` com mensagem indicando o campo obrigatório ausente
- Passo 6: tarefa criada com `status: "Backlog"`, independentemente do valor enviado
- Passo 7: cada tarefa criada possui um `id` (UUID) distinto

## Observações

- Esta etapa cobre apenas o registro (criação) da tarefa. Edição, listagem, filtragem e transição de status (A fazer → Fazendo → Teste → Feito) não fazem parte deste teste.
- Os campos `started_at` e `completed_at` existem no schema, mas permanecem nulos nesta etapa — serão preenchidos em etapa futura, quando a lógica de mudança de status for implementada.
- Não há autenticação nesta etapa; o campo `responsavel` é texto livre.
