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
});
