import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const reglaAjusteTasaResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('ReglaAjusteTasa'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Motor de Cálculo', icon: 'Calculator' },
    listProperties: ['id', 'nombre', 'tipoAjuste', 'valorAjuste', 'aplicaSobre', 'prioridad', 'activo'],
    filterProperties: ['nombre', 'tipoAjuste', 'activo', 'aseguradoraId', 'productoId'],
    editProperties: [
      'nombre', 'descripcion', 'activo', 'prioridad',
      'condiciones',
      'tipoAjuste', 'valorAjuste', 'aplicaSobre',
      'esAcumulativo', 'ordenAplicacion',
      'aseguradoraId', 'productoId', 'tipoVehiculoId',
      'fechaInicio', 'fechaFin',
    ],
    showProperties: [
      'id', 'nombre', 'descripcion', 'activo', 'prioridad',
      'condiciones',
      'tipoAjuste', 'valorAjuste', 'aplicaSobre',
      'esAcumulativo', 'ordenAplicacion',
      'aseguradoraId', 'productoId', 'tipoVehiculoId',
      'fechaInicio', 'fechaFin',
      'createdAt', 'updatedAt',
    ],
    properties: {
      condiciones: {
        type: 'mixed',
        // JSON field — AdminJS lo renderiza como textarea JSON editable
        custom: {
          description: 'JSON con las condiciones de aplicación. Ej: {"anioMin": 0, "anioMax": 3, "origen": ["CHINO"]}',
        },
      },
      descripcion: { type: 'textarea' },
    },
    sort: { sortBy: 'prioridad', direction: 'asc' },
  },
};
