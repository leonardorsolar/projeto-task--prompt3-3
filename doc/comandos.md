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