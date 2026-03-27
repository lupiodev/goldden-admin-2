import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const marcaVehiculoResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('MarcaVehiculo'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Catálogos', icon: 'List' },
    listProperties: ['id', 'nombre', 'origen'],
    editProperties: ['nombre', 'origen'],
    sort: { sortBy: 'nombre', direction: 'asc' },
  },
};
