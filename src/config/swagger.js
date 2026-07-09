const swaggerJsdoc = require('swagger-jsdoc');
require('dotenv').config();

const PORT = process.env.PORT || 4000;

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API de Tareas (Proyecto Escolar)',
      version: '1.0.0',
      description: 'Documentación interactiva de la API para gestionar tareas escolares utilizando Express y MySQL.',
    },
    servers: [
      {
        url: `http://localhost:${PORT}`,
        description: 'Servidor Local de Desarrollo',
      },
    ],
    components: {
      schemas: {
        Tarea: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            titulo: { type: 'string', example: 'Estudiar para el examen' },
            descripcion: { type: 'string', example: 'Repasar los conceptos de bases de datos.' },
            estado: { type: 'string', enum: ['pendiente', 'en_progreso', 'completada'], example: 'pendiente' },
            fecha_limite: { type: 'string', format: 'date', example: '2026-07-15' },
            creado_en: { type: 'string', format: 'date-time', example: '2026-07-07T12:00:00.000Z' }
          }
        }
      }
    },
    paths: {
      '/api/tareas': {
        get: {
          summary: 'Obtener todas las tareas',
          responses: {
            200: {
              description: 'Lista de tareas obtenida con éxito.',
              content: {
                'application/json': {
                  schema: { type: 'array', items: { $ref: '#/components/schemas/Tarea' } }
                }
              }
            }
          }
        },
        post: {
          summary: 'Crear una nueva tarea',
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['titulo'],
                  properties: {
                    titulo: { type: 'string' },
                    descripcion: { type: 'string' },
                    estado: { type: 'string', enum: ['pendiente', 'en_progreso', 'completada'] },
                    fecha_limite: { type: 'string', format: 'date' }
                  }
                }
              }
            }
          },
          responses: {
            201: { description: 'Tarea creada exitosamente.' },
            400: { description: 'Falta el título obligatorio.' }
          }
        }
      },
      '/api/tareas/{id}': {
        get: {
          summary: 'Obtener una tarea por su ID',
          parameters: [
            { in: 'path', name: 'id', required: true, schema: { type: 'integer' }, description: 'ID único de la tarea' }
          ],
          responses: {
            200: {
              description: 'Tarea encontrada.',
              content: { 'application/json': { schema: { $ref: '#/components/schemas/Tarea' } } }
            },
            404: { description: 'Tarea no encontrada.' }
          }
        },
        put: {
          summary: 'Actualizar completamente una tarea',
          parameters: [
            { in: 'path', name: 'id', required: true, schema: { type: 'integer' }, description: 'ID de la tarea a reemplazar' }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['titulo'],
                  properties: {
                    titulo: { type: 'string' },
                    descripcion: { type: 'string' },
                    estado: { type: 'string' },
                    fecha_limite: { type: 'string' }
                  }
                }
              }
            }
          },
          responses: {
            200: { description: 'Tarea actualizada con éxito.' },
            404: { description: 'Tarea no encontrada.' }
          }
        },
        delete: {
          summary: 'Eliminar una tarea',
          parameters: [
            { in: 'path', name: 'id', required: true, schema: { type: 'integer' }, description: 'ID de la tarea a eliminar' }
          ],
          responses: {
            204: { description: 'Tarea eliminada, sin contenido.' },
            404: { description: 'Tarea no encontrada.' }
          }
        }
      },
      '/api/tareas/{id}/estado': {
        patch: {
          summary: 'Actualizar únicamente el estado de una tarea',
          parameters: [
            { in: 'path', name: 'id', required: true, schema: { type: 'integer' }, description: 'ID de la tarea a modificar' }
          ],
          requestBody: {
            required: true,
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    estado: { type: 'string', enum: ['pendiente', 'en_progreso', 'completada'] }
                  }
                }
              }
            }
          },
          responses: {
            200: { description: 'Estado modificado con éxito.' },
            400: { description: 'Estado no válido enviado.' },
            404: { description: 'Tarea no encontrada.' }
          }
        }
      }
    }
  },
  apis: [] // Ya no lee comentarios externos
};

const specs = swaggerJsdoc(options);
module.exports = specs;