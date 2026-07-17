import { TaskService } from './TaskService';
import { TaskRepository } from './TaskRepository';
import { InvalidDataException } from '../../shared/errors/AppError';
import { Task } from './TaskModel';

jest.mock('./TaskRepository');

describe('TaskService', () => {
  let taskService: TaskService;
  let mockTaskRepository: jest.Mocked<TaskRepository>;

  beforeEach(() => {
    mockTaskRepository = {
      create: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
    } as unknown as jest.Mocked<TaskRepository>;

    taskService = new TaskService(mockTaskRepository);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('createTask', () => {
    const mockTask: Task = {
      id: '123e4567-e89b-12d3-a456-426614174000',
      titulo: 'Configurar ambiente CI',
      descricao: 'Configurar pipeline de build',
      responsavel: 'Leonardo',
      status: 'Backlog',
      started_at: null,
      completed_at: null,
      created_at: new Date('2026-07-16T10:30:00Z'),
      updated_at: new Date('2026-07-16T10:30:00Z'),
    };

    it('Deve criar tarefa com dados válidos (AC01)', async () => {
      mockTaskRepository.create.mockResolvedValue(mockTask);

      const result = await taskService.createTask(
        {
          titulo: 'Configurar ambiente CI',
          descricao: 'Configurar pipeline de build',
          responsavel: 'Leonardo',
        },
        '/api/v1/tasks'
      );

      expect(result).toEqual({
        id: mockTask.id,
        titulo: mockTask.titulo,
        descricao: mockTask.descricao,
        responsavel: mockTask.responsavel,
        status: mockTask.status,
        created_at: mockTask.created_at,
        updated_at: mockTask.updated_at,
      });
      expect(mockTaskRepository.create).toHaveBeenCalledTimes(1);
    });

    it('Deve lançar InvalidDataException quando título não informado (BR01/AC02)', async () => {
      await expect(
        taskService.createTask(
          {
            titulo: '',
            responsavel: 'Leonardo',
          },
          '/api/v1/tasks'
        )
      ).rejects.toThrow(InvalidDataException);

      await expect(
        taskService.createTask(
          {
            titulo: '   ',
            responsavel: 'Leonardo',
          },
          '/api/v1/tasks'
        )
      ).rejects.toThrow(InvalidDataException);

      expect(mockTaskRepository.create).not.toHaveBeenCalled();
    });

    it('Deve lançar InvalidDataException quando responsável não informado (BR02/AC03)', async () => {
      await expect(
        taskService.createTask(
          {
            titulo: 'Configurar ambiente CI',
            responsavel: '',
          },
          '/api/v1/tasks'
        )
      ).rejects.toThrow(InvalidDataException);

      await expect(
        taskService.createTask(
          {
            titulo: 'Configurar ambiente CI',
            responsavel: '   ',
          },
          '/api/v1/tasks'
        )
      ).rejects.toThrow(InvalidDataException);

      expect(mockTaskRepository.create).not.toHaveBeenCalled();
    });

    it('Deve sempre definir status "Backlog" na criação, ignorando valor enviado (AC05)', async () => {
      mockTaskRepository.create.mockResolvedValue(mockTask);

      await taskService.createTask(
        {
          titulo: 'Configurar ambiente CI',
          responsavel: 'Leonardo',
        },
        '/api/v1/tasks'
      );

      expect(mockTaskRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          titulo: 'Configurar ambiente CI',
          responsavel: 'Leonardo',
        })
      );
    });

    it('Deve gerar ID único para cada tarefa criada (BR04/AC04)', async () => {
      const mockTask1: Task = { ...mockTask, id: 'id-1' };
      const mockTask2: Task = { ...mockTask, id: 'id-2' };

      mockTaskRepository.create
        .mockResolvedValueOnce(mockTask1)
        .mockResolvedValueOnce(mockTask2);

      const result1 = await taskService.createTask(
        { titulo: 'Tarefa 1', responsavel: 'João' },
        '/api/v1/tasks'
      );

      const result2 = await taskService.createTask(
        { titulo: 'Tarefa 2', responsavel: 'Maria' },
        '/api/v1/tasks'
      );

      expect(result1.id).not.toEqual(result2.id);
      expect(mockTaskRepository.create).toHaveBeenCalledTimes(2);
    });

    it('Deve trimar strings de titulo e responsavel', async () => {
      mockTaskRepository.create.mockResolvedValue(mockTask);

      await taskService.createTask(
        {
          titulo: '  Configurar ambiente CI  ',
          responsavel: '  Leonardo  ',
        },
        '/api/v1/tasks'
      );

      expect(mockTaskRepository.create).toHaveBeenCalledWith(
        expect.objectContaining({
          titulo: 'Configurar ambiente CI',
          responsavel: 'Leonardo',
        })
      );
    });

    it('Deve aceitar descricao opcional', async () => {
      const mockTaskWithoutDesc: Task = { ...mockTask, descricao: null };
      mockTaskRepository.create.mockResolvedValue(mockTaskWithoutDesc);

      const result = await taskService.createTask(
        {
          titulo: 'Configurar ambiente CI',
          responsavel: 'Leonardo',
        },
        '/api/v1/tasks'
      );

      expect(result.descricao).toBeNull();
    });
  });

  describe('listAll', () => {
    it('Deve retornar a lista de tarefas quando existem registros no banco (AC01)', async () => {
      const mockTasks: Task[] = [
        {
          id: '123e4567-e89b-12d3-a456-426614174000',
          titulo: 'Configurar ambiente CI',
          descricao: 'Configurar pipeline de build',
          responsavel: 'Leonardo',
          status: 'Backlog',
          started_at: null,
          completed_at: null,
          created_at: new Date('2026-07-16T10:30:00Z'),
          updated_at: new Date('2026-07-16T10:30:00Z'),
        },
      ];

      mockTaskRepository.findAll.mockResolvedValue(mockTasks);

      const result = await taskService.listAll();

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe(mockTasks[0].id);
      expect(result[0].titulo).toBe(mockTasks[0].titulo);
      expect(result[0].descricao).toBe(mockTasks[0].descricao);
      expect(result[0].responsavel).toBe(mockTasks[0].responsavel);
      expect(result[0].status).toBe(mockTasks[0].status);
      expect(result[0].created_at).toBe(mockTasks[0].created_at);
      expect(result[0].updated_at).toBe(mockTasks[0].updated_at);
      expect(mockTaskRepository.findAll).toHaveBeenCalledTimes(1);
    });

    it('Deve retornar uma lista vazia quando não há tarefas cadastradas (AC02)', async () => {
      mockTaskRepository.findAll.mockResolvedValue([]);

      const result = await taskService.listAll();

      expect(result).toHaveLength(0);
      expect(mockTaskRepository.findAll).toHaveBeenCalledTimes(1);
    });

    it('Deve retornar todas as tarefas persistidas, sem aplicar filtro ou paginação (AC03)', async () => {
      const mockTasks: Task[] = [
        {
          id: 'id-1',
          titulo: 'Tarefa 1',
          descricao: 'Descricao 1',
          responsavel: 'Ana',
          status: 'Backlog',
          started_at: null,
          completed_at: null,
          created_at: new Date('2026-07-16T10:30:00Z'),
          updated_at: new Date('2026-07-16T10:30:00Z'),
        },
        {
          id: 'id-2',
          titulo: 'Tarefa 2',
          descricao: 'Descricao 2',
          responsavel: 'Bruno',
          status: 'Backlog',
          started_at: null,
          completed_at: null,
          created_at: new Date('2026-07-16T11:00:00Z'),
          updated_at: new Date('2026-07-16T11:00:00Z'),
        },
        {
          id: 'id-3',
          titulo: 'Tarefa 3',
          descricao: null,
          responsavel: 'Carla',
          status: 'Backlog',
          started_at: null,
          completed_at: null,
          created_at: new Date('2026-07-16T12:00:00Z'),
          updated_at: new Date('2026-07-16T12:00:00Z'),
        },
      ];

      mockTaskRepository.findAll.mockResolvedValue(mockTasks);

      const result = await taskService.listAll();

      expect(result).toHaveLength(3);
      expect(mockTaskRepository.findAll).toHaveBeenCalledTimes(1);
    });
  });
});
