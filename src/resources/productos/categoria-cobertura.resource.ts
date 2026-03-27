import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const categoriaCoberturaResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('CategoriaCobertura'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Productos y Coberturas', icon: 'Shield' },
    listProperties: ['id', 'codigo', 'nombre', 'bgColor', 'orden', 'activo'],
    editProperties: ['codigo', 'nombre', 'bgColor', 'imagen', 'orden', 'activo'],
    showProperties: ['id', 'codigo', 'nombre', 'bgColor', 'imagen', 'orden', 'activo', 'createdAt'],
    sort: { sortBy: 'orden', direction: 'asc' },
    properties: {
      bgColor: {
        description: 'Color de fondo en formato hex. Ej: #95E3B0',
      },
      imagen: {
        description: 'Nombre del archivo de imagen. Ej: goldden-autos.jpg',
      },
    },
  },
};
