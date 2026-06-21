import type { Board } from '@/features/boards/types';
import type { Task } from '@/features/tasks/types';
import { generateId } from '@/shared/utils/generateId';

const BOARD_COLORS = [
  '#4F46E5',
  '#0EA5E9',
  '#16A34A',
  '#D97706',
  '#DB2777',
  '#7C3AED',
];

function daysAgoIso(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString();
}

export function createSeedData(): { boards: Board[]; tasks: Task[] } {
  const now = new Date().toISOString();

  const frontendId = generateId('board');
  const backendId = generateId('board');
  const pipelineId = generateId('board');

  const boards: Board[] = [
    {
      id: frontendId,
      name: 'Aplicación para manejo de costos',
      description: 'Creación de aplicación con React',
      color: BOARD_COLORS[0]!,
      createdAt: daysAgoIso(21),
      updatedAt: daysAgoIso(1),
    },
    {
      id: backendId,
      name: 'Creación de backend para app de costos',
      description: 'Creación de aplicación con Express',
      color: BOARD_COLORS[1]!,
      createdAt: daysAgoIso(14),
      updatedAt: now,
    },
    {
      id: pipelineId,
      name: 'Creación de flujo CI/CD',
      description: 'CI/CD con Github Actions',
      color: BOARD_COLORS[3]!,
      createdAt: daysAgoIso(30),
      updatedAt: daysAgoIso(5),
    },
  ];

  const tasks: Task[] = [
    {
      id: generateId('task'),
      boardId: frontendId,
      columnId: 'todo',
      title: 'Implementar formulario de inicio de sesión',
      description: 'Crear el formulario de autenticación utilizando React Hook Form y validaciones.',
      priority: 'high',
      assignee: 'Diana Leyla',
      labels: [{ id: generateId('label'), name: 'Login', color: 'yellow' }],
      createdAt: daysAgoIso(10),
      updatedAt: daysAgoIso(10),
      order: 0,
    },
    {
      id: generateId('task'),
      boardId: frontendId,
      columnId: 'todo',
      title: 'Diseñar barra de navegación',
      description: 'Construir el componente Navbar con navegación responsive.',
      priority: 'medium',
      assignee: 'Marco Reyes',
      labels: [{ id: generateId('label'), name: 'Navbar', color: 'blue' }],
      createdAt: daysAgoIso(8),
      updatedAt: daysAgoIso(8),
      order: 1,
    },
    {
      id: generateId('task'),
      boardId: frontendId,
      columnId: 'in-progress',
      title: 'Configurar rutas protegidas',
      description: 'Implementar React Router para restringir acceso a páginas privadas.',
      priority: 'high',
      assignee: 'Román Álvarez',
      labels: [
        { id: generateId('label'), name: 'Route', color: 'purple' },
        { id: generateId('label'), name: 'Web', color: 'blue' },
      ],
      createdAt: daysAgoIso(6),
      updatedAt: daysAgoIso(2),
      order: 0,
    },
    {
      id: generateId('task'),
      boardId: frontendId,
      columnId: 'review',
      title: 'Integrar consumo de API de usuarios',
      description: 'Validar la comunicación entre la interfaz y los endpoints del backend.',
      priority: 'urgent',
      assignee: 'Diana Leyla',
      labels: [{ id: generateId('label'), name: 'API', color: 'red' }],
      createdAt: daysAgoIso(4),
      updatedAt: daysAgoIso(1),
      order: 0,
    },
    {
      id: generateId('task'),
      boardId: frontendId,
      columnId: 'done',
      title: 'Implementar dashboard principal',
      description: 'Crear la vista principal con métricas y componentes reutilizables.',
      priority: 'medium',
      assignee: 'Marco Reyes',
      labels: [
        { id: generateId('label'), name: 'Metrics', color: 'green' },
      ],
      createdAt: daysAgoIso(12),
      updatedAt: daysAgoIso(7),
      order: 0,
    },
    {
      id: generateId('task'),
      boardId: backendId,
      columnId: 'todo',
      title: 'Crear endpoint de registro de usuarios',
      description: 'Desarrollar la API para registrar nuevos usuarios en la base de datos.',
      priority: 'high',
      assignee: 'Rob Carro',
      labels: [{ id: generateId('label'), name: 'Backend', color: 'green' }],
      createdAt: daysAgoIso(5),
      updatedAt: daysAgoIso(5),
      order: 0,
    },
    {
      id: generateId('task'),
      boardId: backendId,
      columnId: 'todo',
      title: 'Implementar autenticación JWT',
      description: 'Agregar generación y validación de tokens para acceso seguro.',
      priority: 'low',
      assignee: 'Rob Carro',
      labels: [{ id: generateId('label'), name: 'Tokens', color: 'orange' }],
      createdAt: daysAgoIso(3),
      updatedAt: daysAgoIso(3),
      order: 1,
    },
    {
      id: generateId('task'),
      boardId: backendId,
      columnId: 'in-progress',
      title: 'Configurar logs estructurados',
      description: 'Migrar los registros de la aplicación a formato JSON para observabilidad.',
      priority: 'urgent',
      assignee: 'Rob Carro',
      labels: [
        { id: generateId('label'), name: 'JSON', color: 'blue' },
        { id: generateId('label'), name: 'Logs', color: 'purple' },
      ],
      createdAt: daysAgoIso(2),
      updatedAt: now,
      order: 0,
    },
    {
      id: generateId('task'),
      boardId: backendId,
      columnId: 'in-progress',
      title: 'Desarrollar pruebas de integración',
      description: 'Cubrir los flujos principales de creación, actualización y eliminación.',
      priority: 'medium',
      assignee: 'Román Álvarez',
      labels: [{ id: generateId('label'), name: 'Testing', color: 'yellow' }],
      createdAt: daysAgoIso(2),
      updatedAt: daysAgoIso(1),
      order: 1,
    },
    {
      id: generateId('task'),
      boardId: backendId,
      columnId: 'review',
      title: 'Optimizar consultas a base de datos',
      description: 'Reducir tiempos de respuesta mediante índices y consultas eficientes.',
      priority: 'low',
      assignee: 'Marco Reyes',
      labels: [],
      createdAt: daysAgoIso(1),
      updatedAt: daysAgoIso(1),
      order: 0,
    },
    {
      id: generateId('task'),
      boardId: backendId,
      columnId: 'done',
      title: 'Implementar documentación OpenAPI',
      description: 'Generar documentación automática para los endpoints REST.',
      priority: 'medium',
      assignee: 'Rob Carro',
      labels: [{ id: generateId('label'), name: 'DOCs', color: 'orange' }],
      createdAt: daysAgoIso(9),
      updatedAt: daysAgoIso(8),
      order: 0,
    },

    {
      id: generateId('task'),
      boardId: pipelineId,
      columnId: 'todo',
      title: 'Configurar pipeline de integración continua',
      description: 'Crear workflow para ejecutar lint, pruebas unitarias y build automáticamente.',
      priority: 'medium',
      assignee: 'Diana Leyla',
      labels: [{ id: generateId('label'), name: 'Pipeline', color: 'blue' }],
      createdAt: daysAgoIso(15),
      updatedAt: daysAgoIso(15),
      order: 0,
    },
    {
      id: generateId('task'),
      boardId: pipelineId,
      columnId: 'in-progress',
      title: 'Automatizar despliegue a entorno de pruebas',
      description: 'Configurar despliegue automático después de una compilación exitosa.',
      priority: 'high',
      assignee: 'Marco Reyes',
      labels: [{ id: generateId('label'), name: 'CI/CD', color: 'red' }],
      createdAt: daysAgoIso(11),
      updatedAt: daysAgoIso(3),
      order: 0,
    },
    {
      id: generateId('task'),
      boardId: pipelineId,
      columnId: 'done',
      title: 'Configurar escaneo de imágenes Docker',
      description: 'Agregar validaciones de seguridad antes de publicar imágenes.',
      priority: 'low',
      assignee: 'Diana Leyla',
      labels: [],
      createdAt: daysAgoIso(20),
      updatedAt: daysAgoIso(18),
      order: 0,
    },
  ];

  return { boards, tasks };
}
