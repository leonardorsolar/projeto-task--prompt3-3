export interface Task {
  id: string;
  titulo: string;
  descricao: string | null;
  responsavel: string;
  status: string;
  started_at: Date | null;
  completed_at: Date | null;
  created_at: Date;
  updated_at: Date;
}

export type TaskStatus = 'Backlog' | 'A fazer' | 'Fazendo' | 'Teste' | 'Feito';
