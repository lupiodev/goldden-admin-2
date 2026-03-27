import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const usuarioRolResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('UsuarioRol'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Sistema', icon: 'Settings' },
    listProperties: ['id', 'usuarioId', 'rolId', 'activo', 'createdAt'],
    editProperties: ['usuarioId', 'rolId', 'activo'],
    showProperties: ['id', 'usuarioId', 'rolId', 'activo', 'createdAt', 'updatedAt'],
  },
};
