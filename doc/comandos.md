# Instalar dependências
npm install

# Subir PostgreSQL
docker compose up -d

# Ou desenvolvimento com hot-reload
npm run dev

#  Testar a api no ar: health
http://localhost:3000/health

# Testes
npm test

# Lint
npm run lint

#  Testar criação de tarefa api/v1/tasks
curl -X POST http://localhost:3000/api/v1/tasks \
  -H "Content-Type: application/json" \
  -d '{"titulo":"","descricao":"Descrição","responsavel":"João"}'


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