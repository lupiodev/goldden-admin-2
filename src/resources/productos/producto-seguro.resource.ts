import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const productoSeguroResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('ProductoSeguro'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Productos y Coberturas', icon: 'Shield' },
    listProperties: ['id', 'nombre', 'tasaBase', 'activo', 'aseguradoraId'],
    filterProperties: ['nombre', 'activo', 'aseguradoraId'],
    editProperties: ['nombre', 'tasaBase', 'activo', 'aseguradoraId'],
    showProperties: ['id', 'nombre', 'tasaBase', 'activo', 'aseguradoraId', 'createdAt'],
    properties: {
      tasaBase: {
        description: 'Tasa base del producto expresada como decimal. Ej: 0.035 = 3.5%',
      },
    },
  },
};
