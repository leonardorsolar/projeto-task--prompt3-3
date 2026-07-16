# Instalar dependências
npm install

# Subir PostgreSQL
docker compose up -d

# Compilar e iniciar
npm run build && npm start

# Ou desenvolvimento com hot-reload
npm run dev

# Testes
npm test

# Lint
npm run lint
Checklist atualizado no Sprint:
- Configurar ambiente (Node.js, TypeScript)
- Docker Compose com PostgreSQL
- Estrutura de pastas conforme arquitetura
- Conexão com o banco (pool pg)
- ESLint + Prettier