import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const auditoriaResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('AuditoriaAccion'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Sistema', icon: 'Settings' },
    listProperties: ['id', 'usuarioId', 'accion', 'modelo', 'entidadId', 'fecha'],
    filterProperties: ['usuarioId', 'accion', 'modelo', 'fecha'],
    showProperties: ['id', 'usuarioId', 'accion', 'modelo', 'entidadId', 'datosAnteriores', 'datosNuevos', 'fecha'],
    actions: {
      new: { isAccessible: false },
      edit: { isAccessible: false },
      delete: { isAccessible: false },
    },
  },
};
