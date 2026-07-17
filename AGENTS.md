# AGENTS.md — Sistema de Gestão de Tarefas

## 1. Visão Geral do Projeto

- **Objetivo:** API REST backend para registro e gestão de tarefas da equipe
- **Domínio:** Gestão de tarefas interna — membros da equipe registram tarefas com título, descrição, responsável e status inicial
- **Descrição:** Sistema interno que persiste tarefas no PostgreSQL com status "Backlog". Atualmente cobre apenas criação (POST). Edição, listagem, filtragem e transição de status são escopo futuro.

## 2. Stack Tecnológica

| Camada | Tecnologia |
|--------|------------|
| Linguagem | TypeScript 5.7 |
| Runtime | Node.js 18+ |
| Framework | Express 4.21 |
| Banco | PostgreSQL 16 (via Docker) |
| Driver DB | `pg` (sem ORM) |
| Documentação API | Swagger/OpenAPI (`swagger-ui-express`) |
| Testes Unitários | Jest 29 + ts-jest |
| Testes Integração | Supertest 7 |
| Linting | ESLint 9 + @typescript-eslint |
| Formatação | Prettier 3.4 |
| Build | TypeScript compiler (`tsc`) |
| Containerização | Docker + Docker Compose |
| Variáveis de ambiente | dotenv |

## 3. Arquitetura

### Padrão
Arquitetura em camadas com Repository Pattern, organizada modularmente por feature.

### Camadas

```
Request → Routes → Controller → Service → Repository → PostgreSQL
```

- **Routes:** Define endpoints HTTP, injeta dependências via container
- **Controller:** Recebe requests, extrai dados, delega ao Service, retorna responses
- **Service:** Lógica de negócio, validações (BR01-BR05), orquestração
- **Repository:** Acesso a dados, queries SQL diretas via driver `pg`
- **Model:** Interfaces que representam entidades do banco
- **DTOs:** Data Transfer Objects para requests e responses

### Container (Injeção de Dependências)
Dependências são instanciadas e exportadas em `src/shared/container/`. Cada módulo tem seu arquivo de container (`task.container.ts`). O container é importado diretamente nos Routes.

### Tratamento de Erros
Hierarquia de exceções:
```
ApplicationException (raiz)
├── DomainException (400)
│   └── InvalidDataException   # campos obrigatórios ausentes
└── InfrastructureException (500)
    └── DatabaseException      # falhas de banco
```

Middleware global `errorHandler` captura erros e retorna JSON padronizado.

## 4. Convenções de Código

### Nomenclatura
- **Arquivos de classes:** PascalCase (`TaskService.ts`, `TaskController.ts`)
- **Arquivos de testes:** camelCase com sufixo `.test.ts` (`task.test.ts`, `task.integration.test.ts`)
- **Interfaces/Types:** PascalCase (`Task`, `CreateTaskDTO`, `TaskResponseDTO`)
- **Variáveis/funções:** camelCase (`taskRepository`, `createTask`)
- **Constantes:** UPPER_SNAKE_CASE (apenas em configs)
- **Prefixo de log:** `[Camada]` — ex: `[Controller]`, `[Service]`, `[Database]`, `[Server]`

### Organização dos Arquivos
- Um módulo por pasta em `src/modules/`
- Cada módulo contém: Controller, Service, Repository, Model, DTO, Routes, testes
- Código compartilhado em `src/shared/` (config, database, errors, middlewares, container, docs)

### Estilo de Código
- Prettier: singleQuote, trailingComma es5, printWidth 100, tabWidth 2, semicolons
- ESLint: `@typescript-eslint/no-explicit-any: error`, `@typescript-eslint/no-unused-vars: error` (prefixo `_` permitido)
- `explicit-function-return-type: off`
- Sem comentários no código (exceto se solicitado)
- Uso de `async/await` para operações assíncronas
- Trimming em strings de input antes de persistir

### Tratamento de Erros
- Exceções domain usam `InvalidDataException` (400)
- Exceções de infra usam `DatabaseException` (500)
- Controller delega erros via `next(error)` para o middleware global
- Nunca expor stack trace do erro original ao cliente

### Logging
| Camada | O que logar | Formato |
|--------|-------------|---------|
| Server | Inicialização | `[Server] Running on port {port}` |
| Database | Conexão/erro | `[Database] ...` |
| Controller | Request recebida | `[Controller] Request recebida: POST {path}` |
| Service | Sucesso | `[Service] Tarefa criada com sucesso: {id}` |
| Erros | Todos os erros | `[Error] {message}` + stack |

## 5. Fluxo de Desenvolvimento

### Instalação
```bash
npm install
cp .env.example .env
# Editar .env com dados de conexão
```

### Executar PostgreSQL
```bash
docker compose up -d
```

### Desenvolvimento (hot-reload)
```bash
npm run dev
```

### Build
```bash
npm run build
```

### Produção
```bash
npm start
```

### Testes
```bash
npm test                                    # Todos os testes
npm run test:watch                          # Watch mode
npm run test:coverage                       # Com cobertura
npm test -- --testPathPattern=task.test.ts  # Unitários apenas
npm test -- --testPathPattern=task.integration.test.ts  # Integração apenas
```

### Lint
```bash
npm run lint       # Verificar
npm run lint:fix   # Corrigir
```

### Formatação
```bash
npm run format
```

### Metas de Cobertura
| Métrica | Meta Global | Meta TaskService |
|---------|-------------|------------------|
| Lines | ≥ 80% | ≥ 80% |
| Branches | ≥ 70% | ≥ 70% |
| Functions | - | 100% |

## 6. Localização da Documentação de Produto

Toda a documentação de produto, specs técnicas, sprints e testes de sistema fica em `doc/Parte01/`:

| Documento | Caminho |
|-----------|---------|
| PRD | `doc/Parte01/PRD-registrar-tarefa.md` |
| TechSpec | `doc/Parte01/TechSpec-registrar-tarefa.md` |
| Sprint/Roadmap | `doc/Parte01/Sprints-registrar-tarefa.md` |
| Teste de Sistema | `doc/Parte01/TesteDeSistema-registrar-tarefa.md` |
| Teste de Sistema (Setup) | `doc/Parte01/TesteDeSistema-setup.md` |
| Relatórios | `doc/Parte01/Relatorio-Bloco{1-4}.md` |
| Comandos úteis | `doc/comandos.md` |

**Antes de implementar qualquer feature, localizar e ler os documentos correspondentes em `doc/Parte01/`.**

## 7. Regras para a IA

### A IA deve sempre:
- Ler os documentos de produto/técnicos relevantes em `doc/Parte01/` antes de implementar
- Respeitar a arquitetura existente (camadas, módulos, container)
- Preservar o estilo do projeto (Prettier, ESLint, convenções de nomenclatura)
- Modificar apenas arquivos relacionados à tarefa
- Evitar alterações desnecessárias
- Reutilizar componentes existentes (AppError, container, connection, errorHandler)
- Consultar o MCP Context7 para documentação oficial de frameworks/bibliotecas quando não tiver certeza sobre a API atual
- Sinalizar quando faltar documentação necessária para a tarefa, em vez de assumir
- Rodar `npm run lint`, `npm test`, `npm run build` ao final de qualquer tarefa

### A IA nunca deve:
- Mudar arquitetura sem solicitação explícita
- Adicionar dependências sem justificativa
- Alterar código fora do escopo da tarefa
- Remover funcionalidades existentes
- Quebrar compatibilidade
- Commitar ou dar push sem solicitação explícita
- Expor ou hardcodar segredos/credenciais
- Usar `any` (regra ESLint: `@typescript-eslint/no-explicit-any: error`)

## 8. Estrutura do Projeto

```
├── doc/
│   ├── comandos.md
│   └── Parte01/
│       ├── PRD-registrar-tarefa.md
│       ├── Relatorio-Bloco1.md
│       ├── Relatorio-Bloco2.md
│       ├── Relatorio-Bloco3.md
│       ├── Relatorio-Bloco4.md
│       ├── Sprints-registrar-tarefa.md
│       ├── TechSpec-registrar-tarefa.md
│       ├── TesteDeSistema-registrar-tarefa.md
│       └── TesteDeSistema-setup.md
├── docs/                          # (vazio)
├── sql/
│   └── init.sql                   # DDL da tabela tarefas
├── src/
│   ├── modules/
│   │   └── tasks/
│   │       ├── TaskController.ts
│   │       ├── TaskService.ts
│   │       ├── TaskRepository.ts
│   │       ├── TaskModel.ts
│   │       ├── TaskDTO.ts
│   │       ├── TaskRoutes.ts
│   │       ├── task.test.ts
│   │       └── task.integration.test.ts
│   ├── shared/
│   │   ├── config/
│   │   │   └── env.ts
│   │   ├── container/
│   │   │   ├── index.ts
│   │   │   └── task.container.ts
│   │   ├── database/
│   │   │   └── connection.ts
│   │   ├── docs/
│   │   │   └── swagger.json
│   │   ├── errors/
│   │   │   └── AppError.ts
│   │   └── middlewares/
│   │       └── errorHandler.ts
│   ├── app.ts
│   └── server.ts
├── .env.example
├── .gitignore
├── .dockerignore
├── .prettierrc
├── docker-compose.yml
├── Dockerfile
├── eslint.config.js
├── jest.config.ts
├── opencode.json
├── package.json
├── tsconfig.json
├── tsconfig.test.json
└── AGENTS.md
```

## 9. Comandos Úteis

```bash
# Setup
npm install
cp .env.example .env
docker compose up -d

# Desenvolvimento
npm run dev

# Build e Produção
npm run build
npm start

# Testes
npm test
npm run test:watch
npm run test:coverage
npm test -- --testPathPattern=task.test.ts
npm test -- --testPathPattern=task.integration.test.ts

# Lint e Formatação
npm run lint
npm run lint:fix
npm run format

# Docker
docker compose up -d
docker compose down
docker compose logs -f postgres
docker compose exec postgres psql -U postgres -d gestao_tarefas

# Health Check
curl http://localhost:3000/health

# Swagger
# Acesse: http://localhost:3000/api-docs

# Database Migration (se disponível)
npm run db:migrate
```

## 10. Checklist Antes de Finalizar Qualquer Tarefa

- [ ] `npm run build` — compila sem erros
- [ ] `npm test` — todos os testes passam
- [ ] `npm run lint` — sem erros de lint
- [ ] `npm run format` — formatação aplicada
- [ ] Documentação em `doc/Parte01/` atualizada (se aplicável)
- [ ] Apenas arquivos necessários foram modificados
- [ ] Nenhuma dependência nova adicionada sem justificativa
- [ ] Nenhum segredo/credencial exposto
- [ ] Testes escritos para nova funcionalidade
- [ ] Cobertura de testes dentro das metas

## 11. Formato das Respostas da IA

Ao concluir qualquer tarefa, a IA deve informar:

### Resumo da Implementação
Breve descrição do que foi feito.

### Arquivos Criados
Lista de arquivos novos (se houver).

### Arquivos Modificados
Lista de arquivos alterados com descrição das mudanças.

### Decisões Tomadas
Justificativa de escolhas técnicas relevantes.

### Comandos Executados
Todos os comandos rodados durante a tarefa.

### Possíveis Impactos
Efeitos colaterais, breaking changes, ou riscos identificados.

### Próximos Passos
Sugestões de melhorias ou tarefas futuras relacionadas.

### Atualização de Documentação
Indicar se Sprint, TesteDeSistema ou Changelog foram atualizados.
