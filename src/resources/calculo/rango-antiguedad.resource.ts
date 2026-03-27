import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const rangoAntiguedadResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('RangoAntiguedad'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Motor de Cálculo', icon: 'Calculator' },
    listProperties: ['id', 'nombre', 'aniosMin', 'aniosMax', 'tipoAjuste', 'valorAjuste', 'activo'],
    editProperties: ['nombre', 'aniosMin', 'aniosMax', 'tipoAjuste', 'valorAjuste', 'origenVehiculo', 'aseguradoraId', 'tipoVehiculoId', 'activo'],
    sort: { sortBy: 'aniosMin', direction: 'asc' },
  },
};
