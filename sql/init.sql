-- Criação da tabela de tarefas
CREATE TABLE IF NOT EXISTS tarefas (
  id            UUID          PRIMARY KEY DEFAULT gen_random_uuid(),
  titulo        VARCHAR(255)  NOT NULL,
  descricao     TEXT,
  responsavel   VARCHAR(255)  NOT NULL,
  status        VARCHAR(20)   NOT NULL DEFAULT 'Backlog',
  started_at    TIMESTAMP,
  completed_at  TIMESTAMP,
  created_at    TIMESTAMP     DEFAULT NOW(),
  updated_at    TIMESTAMP     DEFAULT NOW()
);

-- Índices para performance
CREATE INDEX IF NOT EXISTS idx_tarefas_status ON tarefas(status);
CREATE INDEX IF NOT EXISTS idx_tarefas_responsavel ON tarefas(responsavel);
CREATE INDEX IF NOT EXISTS idx_tarefas_created_at ON tarefas(created_at);
