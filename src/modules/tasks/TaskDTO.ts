export interface CreateTaskDTO {
  titulo: string;
  descricao?: string | null;
  responsavel: string;
}

export interface TaskResponseDTO {
  id: string;
  titulo: string;
  descricao: string | null;
  responsavel: string;
  status: string;
  created_at: Date;
  updated_at: Date;
}
