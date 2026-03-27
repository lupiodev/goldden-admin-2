import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const tipoVehiculoResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('TipoVehiculo'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Catálogos', icon: 'List' },
    listProperties: ['id', 'nombre', 'activo'],
    editProperties: ['nombre', 'activo'],
  },
};
