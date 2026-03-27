import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const modeloVehiculoResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('ModeloVehiculo'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Catálogos', icon: 'List' },
    listProperties: ['id', 'nombre', 'marcaId'],
    filterProperties: ['nombre', 'marcaId'],
    editProperties: ['nombre', 'marcaId'],
    sort: { sortBy: 'nombre', direction: 'asc' },
  },
};
