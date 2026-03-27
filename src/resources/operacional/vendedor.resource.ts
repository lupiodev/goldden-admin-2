import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const vendedorResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('Vendedor'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Operacional', icon: 'User' },
    listProperties: ['id', 'nombre', 'apellido', 'correo', 'telefono', 'usuarioId', 'fechaIngreso'],
    filterProperties: ['nombre', 'apellido', 'correo'],
    editProperties: ['nombre', 'apellido', 'correo', 'telefono', 'usuarioId'],
    showProperties: ['id', 'nombre', 'apellido', 'correo', 'telefono', 'usuarioId', 'fechaIngreso', 'createdAt'],
  },
};
