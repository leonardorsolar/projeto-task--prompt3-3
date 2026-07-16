# Relatório — Bloco 1: Setup do Projeto

## Checklist das Tarefas Concluídas

- [x] Configurar ambiente (Node.js, TypeScript)
- [x] Docker Compose com PostgreSQL
- [x] Estrutura de pastas conforme arquitetura (modules/tasks + shared/)
- [x] Conexão com o banco (pool `pg`)
- [x] ESLint + Prettier

## Arquivos Criados

### Configuração do Projeto
- `package.json` — Dependências e scripts
- `tsconfig.json` — Configuração do TypeScript
- `jest.config.ts` — Configuração do Jest
- `eslint.config.js` — Configuração do ESLint
- `.prettierrc` — Configuração do Prettier
- `.gitignore` — Arquivos ignorados pelo Git

### Docker
- `docker-compose.yml` — Orquestração do PostgreSQL
- `Dockerfile` — Build da aplicação
- `.dockerignore` — Arquivos ignorados pelo Docker

### Banco de Dados
- `sql/init.sql` — Script de criação da tabela `tarefas`

### Variáveis de Ambiente
- `.env` — Variáveis de ambiente (não versionado)
- `.env.example` — Exemplo de variáveis de ambiente

### Estrutura de Código

#### Fonte (`src/`)
- `src/app.ts` — Configuração do Express
- `src/server.ts` — Ponto de entrada da aplicação

#### Módulo de Tarefas (`src/modules/tasks/`)
- `TaskModel.ts` — Interface da entidade Task
- `TaskDTO.ts` — Data Transfer Objects
- `TaskRepository.ts` — Acesso a dados (queries pg)
- `TaskService.ts` — Lógica de negócio
- `TaskController.ts` — Recebe requests, chama o service
- `TaskRoutes.ts` — Rotas do módulo

#### Compartilhado (`src/shared/`)
- `config/env.ts` — Configuração de variáveis de ambiente
- `database/connection.ts` — Pool de conexão PostgreSQL
- `errors/AppError.ts` — Hierarquia de exceções
- `middlewares/errorHandler.ts` — Middleware global de erros

### Documentação
- `doc/Parte01/TesteDeSistema-setup.md` — Testes de sistema para o setup

## Justificativa das Alterações

### 1. Configuração do Projeto
- **package.json**: Configurado com todas as dependências necessárias conforme a TechSpec (Express, pg, TypeScript, Jest, Supertest, ESLint, Prettier)
- **tsconfig.json**: Configurado para compilar TypeScript para JavaScript, com strict mode habilitado
- **jest.config.ts**: Configurado com ts-jest para testes unitários e de integração
- **eslint.config.js**: Configurado com regras TypeScript e Prettier
- **.prettierrc**: Configurado para manter código padronizado

### 2. Docker
- **docker-compose.yml**: Configurado com PostgreSQL 16 Alpine, com healthcheck e volumes persistentes
- **Dockerfile**: Configurado com Node.js 20 Alpine, build multi-stage para produção
- **.dockerignore**: Otimizado para ignorar arquivos desnecessários

### 3. Banco de Dados
- **sql/init.sql**: Criado conforme schema da TechSpec, com índices para performance

### 4. Estrutura de Código
- Seguindo arquitetura modular por feature conforme TechSpec
- Camadas separadas: Controller → Service → Repository
- Compartilhado: database, errors, middlewares, config

## Comandos para Executar a Aplicação

### Instalação
```bash
npm install
```

### Desenvolvimento
```bash
# Subir PostgreSQL
docker compose up -d

# Instalar dependências
npm install

# Compilar TypeScript
npm run build

# Iniciar aplicação
npm start

# Ou usar nodemon para desenvolvimento
npm run dev
```

### Testes
```bash
# Executar todos os testes
npm test

# Executar testes em modo watch
npm run test:watch

# Executar testes com cobertura
npm run test:coverage
```

### Lint e Formatação
```bash
# Verificar erros de lint
npm run lint

# Corrigir erros de lint
npm run lint:fix

# Formatar código
npm run format
```

### Docker
```bash
# Subir containers
docker compose up -d

# Ver logs
docker compose logs -f

# Parar containers
docker compose down

# Rebuild
docker compose up -d --build
```

## Pendências para o Próximo Bloco

### Bloco 2 — Core do Domínio
- [ ] Script SQL de criação da tabela `tarefas` (já criado em `sql/init.sql`)
- [ ] `TaskModel.ts` (já criado)
- [ ] `TaskDTO.ts` (já criado)
- [ ] `TaskRepository.ts` (já criado)
- [ ] `TaskService.ts` (já criado com validações)
- [ ] `TaskController.ts` (já criado)
- [ ] `TaskRoutes.ts` (já criado)
- [ ] Hierarquia de exceções (`AppError`, `InvalidDataException`, `DatabaseException`) (já criado)
- [ ] Middleware global de tratamento de erros (já criado)

### Bloco 3 — Qualidade
- [ ] Testes unitários do `TaskService` (cobrindo AC01–AC05)
- [ ] Testes de integração do `POST /api/v1/tasks`
- [ ] Conferir cobertura (≥80% linha, ≥70% branch, 100% function no TaskService)

### Bloco 4 — Documentação e Finalização
- [ ] Documentar endpoint no Swagger/OpenAPI
- [ ] README (instalação, execução, variáveis de ambiente, Docker Compose)
- [ ] Revisão final e checklist de entrega

## Observações

1. **Arquitetura**: Todos os arquivos foram criados seguindo a estrutura definida na TechSpec
2. **Padrões**: Código segue os padrões de nomenclatura e organização especificados
3. **Docker**: PostgreSQL configurado com healthcheck para garantir disponibilidade
4. **TypeScript**: Configuração estrita para garantir type safety
5. **Testes**: Jest configurado com thresholds de cobertura conforme TechSpec

## Status

✅ **Bloco 1 concluído com sucesso**

Todos os itens do checklist foram implementados e marcados como concluídos no documento de Sprints.
