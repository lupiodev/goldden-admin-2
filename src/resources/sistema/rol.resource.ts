import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const rolResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('Rol'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Sistema', icon: 'Settings' },
    listProperties: ['id', 'nombre', 'descripcion', 'createdAt'],
    editProperties: ['nombre', 'descripcion'],
    showProperties: ['id', 'nombre', 'descripcion', 'createdAt', 'updatedAt'],
  },
};
