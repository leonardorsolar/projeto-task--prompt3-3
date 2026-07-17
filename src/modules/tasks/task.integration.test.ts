import request from 'supertest';
import express from 'express';
import { errorHandler } from '../../shared/middlewares/errorHandler';
import { TaskRepository } from './TaskRepository';
import { TaskService } from './TaskService';
import { TaskController } from './TaskController';
import { Task } from './TaskModel';

jest.mock('./TaskRepository');

describe('POST /api/v1/tasks', () => {
  let app: express.Application;
  let mockTaskRepository: jest.Mocked<TaskRepository>;

  beforeEach(() => {
    mockTaskRepository = {
      create: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
    } as unknown as jest.Mocked<TaskRepository>;

    const taskService = new TaskService(mockTaskRepository);
    const taskController = new TaskController(taskService);

    const router = express.Router();
    router.post('/tasks', taskController.create);
    router.get('/tasks', taskController.list);

    app = express();
    app.use(express.json());
    app.use('/api/v1', router);
    app.use(errorHandler);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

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

  it('Deve retornar 201 com body correto para dados válidos (AC01)', async () => {
    mockTaskRepository.create.mockResolvedValue(mockTask);

    const response = await request(app)
      .post('/api/v1/tasks')
      .send({
        titulo: 'Configurar ambiente CI',
        descricao: 'Configurar pipeline de build',
        responsavel: 'Leonardo',
      });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
    expect(response.body.titulo).toBe('Configurar ambiente CI');
    expect(response.body.descricao).toBe('Configurar pipeline de build');
    expect(response.body.responsavel).toBe('Leonardo');
    expect(response.body.status).toBe('Backlog');
    expect(response.body).toHaveProperty('created_at');
    expect(response.body).toHaveProperty('updated_at');
  });

  it('Deve retornar 400 quando título ausente (AC02)', async () => {
    const response = await request(app)
      .post('/api/v1/tasks')
      .send({
        descricao: 'Configurar pipeline de build',
        responsavel: 'Leonardo',
      });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error');
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.message).toContain('titulo');
  });

  it('Deve retornar 400 quando responsável ausente (AC03)', async () => {
    const response = await request(app)
      .post('/api/v1/tasks')
      .send({
        titulo: 'Configurar ambiente CI',
        descricao: 'Configurar pipeline de build',
      });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error');
    expect(response.body.error.code).toBe('VALIDATION_ERROR');
    expect(response.body.error.message).toContain('responsavel');
  });

  it('Deve retornar IDs diferentes para cada requisição válida (AC04)', async () => {
    const mockTask1: Task = { ...mockTask, id: 'id-1' };
    const mockTask2: Task = { ...mockTask, id: 'id-2' };

    mockTaskRepository.create
      .mockResolvedValueOnce(mockTask1)
      .mockResolvedValueOnce(mockTask2);

    const response1 = await request(app)
      .post('/api/v1/tasks')
      .send({
        titulo: 'Tarefa 1',
        responsavel: 'João',
      });

    const response2 = await request(app)
      .post('/api/v1/tasks')
      .send({
        titulo: 'Tarefa 2',
        responsavel: 'Maria',
      });

    expect(response1.status).toBe(201);
    expect(response2.status).toBe(201);
    expect(response1.body.id).not.toEqual(response2.body.id);
  });

  it('Deve ignorar status enviado e sempre criar com "Backlog" (AC05)', async () => {
    mockTaskRepository.create.mockResolvedValue(mockTask);

    const response = await request(app)
      .post('/api/v1/tasks')
      .send({
        titulo: 'Configurar ambiente CI',
        descricao: 'Configurar pipeline de build',
        responsavel: 'Leonardo',
        status: 'Feito',
      });

    expect(response.status).toBe(201);
    expect(response.body.status).toBe('Backlog');
  });

  it('Deve retornar 400 quando titulo e responsavel estão vazios', async () => {
    const response = await request(app)
      .post('/api/v1/tasks')
      .send({
        titulo: '',
        responsavel: '',
      });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error');
  });

  it('Deve retornar 400 quando body está vazio', async () => {
    const response = await request(app)
      .post('/api/v1/tasks')
      .send({});

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error');
  });
});

describe('GET /api/v1/tasks', () => {
  let app: express.Application;
  let mockTaskRepository: jest.Mocked<TaskRepository>;

  beforeEach(() => {
    mockTaskRepository = {
      create: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
    } as unknown as jest.Mocked<TaskRepository>;

    const taskService = new TaskService(mockTaskRepository);
    const taskController = new TaskController(taskService);

    const router = express.Router();
    router.post('/tasks', taskController.create);
    router.get('/tasks', taskController.list);

    app = express();
    app.use(express.json());
    app.use('/api/v1', router);
    app.use(errorHandler);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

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

  it('Deve retornar 200 com lista de tarefas (AC01)', async () => {
    mockTaskRepository.findAll.mockResolvedValue([mockTask]);

    const response = await request(app).get('/api/v1/tasks');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body).toHaveLength(1);
    expect(response.body[0].id).toBe(mockTask.id);
    expect(response.body[0].titulo).toBe(mockTask.titulo);
    expect(response.body[0].descricao).toBe(mockTask.descricao);
    expect(response.body[0].responsavel).toBe(mockTask.responsavel);
    expect(response.body[0].status).toBe(mockTask.status);
    expect(response.body[0]).toHaveProperty('created_at');
    expect(response.body[0]).toHaveProperty('updated_at');
  });

  it('Deve retornar 200 com array vazio quando não há tarefas (AC02)', async () => {
    mockTaskRepository.findAll.mockResolvedValue([]);

    const response = await request(app).get('/api/v1/tasks');

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body).toHaveLength(0);
  });

  it('Deve retornar todas as tarefas cadastradas (AC03)', async () => {
    const mockTasks: Task[] = [
      { ...mockTask, id: 'id-1', titulo: 'Tarefa 1', responsavel: 'Ana' },
      { ...mockTask, id: 'id-2', titulo: 'Tarefa 2', responsavel: 'Bruno' },
      { ...mockTask, id: 'id-3', titulo: 'Tarefa 3', responsavel: 'Carla' },
    ];

    mockTaskRepository.findAll.mockResolvedValue(mockTasks);

    const response = await request(app).get('/api/v1/tasks');

    expect(response.status).toBe(200);
    expect(response.body).toHaveLength(3);
    expect(response.body[0].id).toBe('id-1');
    expect(response.body[1].id).toBe('id-2');
    expect(response.body[2].id).toBe('id-3');
  });
});
