# Teste de Sistema — Setup do Projeto

## Funcionalidade

Setup e Foundation do Sistema de Gestão de Tarefas

## Objetivo

Validar que o ambiente de desenvolvimento está configurado corretamente e que a aplicação consegue se conectar ao banco de dados PostgreSQL.

## Pré-requisitos

- Docker e Docker Compose instalados
- Node.js 20+ instalado
- npm instalado

## Passo a Passo

### 1. Verificar estrutura de pastas

```bash
ls -la
```

**Resultado esperado:** Estrutura de pastas conforme a TechSpec:
```
├── src/
│   ├── modules/
│   │   └── tasks/
│   ├── shared/
│   │   ├── database/
│   │   ├── errors/
│   │   ├── middlewares/
│   │   └── config/
│   ├── app.ts
│   └── server.ts
├── sql/
├── doc/
├── docker-compose.yml
├── package.json
├── tsconfig.json
└── .env
```

### 2. Instalar dependências

```bash
npm install
```

**Resultado esperado:** Todas as dependências são instaladas sem erros.

### 3. Verificar configuração do TypeScript

```bash
npx tsc --noEmit
```

**Resultado esperado:** Nenhum erro de compilação.

### 4. Verificar configuração do ESLint

```bash
npm run lint
```

**Resultado esperado:** Nenhum erro de lint (ou apenas warnings).

### 5. Verificar configuração do Prettier

```bash
npm run format -- --check
```

**Resultado esperado:** Todos os arquivos formatados corretamente.

### 6. Subir PostgreSQL via Docker

```bash
docker compose up -d
```

**Resultado esperado:** Container PostgreSQL iniciado e saudável.

### 7. Verificar conexão com o banco

```bash
docker compose exec postgres psql -U postgres -d gestao_tarefas -c "\dt"
```

**Resultado esperado:** Tabela `tarefas` existe.

### 8. Verificar estrutura da tabela

```bash
docker compose exec postgres psql -U postgres -d gestao_tarefas -c "\d tarefas"
```

**Resultado esperado:** Todas as colunas conforme o schema da TechSpec:
- id (UUID, PK)
- titulo (VARCHAR(255), NOT NULL)
- descricao (TEXT)
- responsavel (VARCHAR(255), NOT NULL)
- status (VARCHAR(20), NOT NULL, DEFAULT 'Backlog')
- started_at (TIMESTAMP)
- completed_at (TIMESTAMP)
- created_at (TIMESTAMP, DEFAULT NOW())
- updated_at (TIMESTAMP, DEFAULT NOW())

### 9. Compilar a aplicação

```bash
npm run build
```

**Resultado esperado:** Compilação sem erros, arquivos gerados em `dist/`.

### 10. Verificar health check

```bash
npm start &
sleep 2
curl http://localhost:3000/health
```

**Resultado esperado:**
```json
{
  "status": "ok",
  "timestamp": "2026-07-16T..."
}
```

### 11. Parar a aplicação

```bash
pkill -f "node dist/server.js"
```

### 12. Parar o Docker

```bash
docker compose down
```

**Resultado esperado:** Containers parados e removidos.

## Resultado Esperado Geral

- [ ] Dependências instaladas sem erros
- [ ] TypeScript compila sem erros
- [ ] ESLint não reporta erros
- [ ] Prettier formata corretamente
- [ ] PostgreSQL sobe via Docker
- [ ] Tabela `tarefas` criada com schema correto
- [ ] Aplicação compila e inicia
- [ ] Health check retorna status ok

## Observações

- Esta etapa valida apenas o setup do projeto. A funcionalidade de registrar tarefas será testada no Bloco 2.
- O endpoint `/health` é usado apenas para verificar se a aplicação está rodando.
- O PostgreSQL deve estar rodando antes de iniciar a aplicação.
