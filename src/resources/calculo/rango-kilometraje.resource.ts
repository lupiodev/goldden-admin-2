import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const rangoKilometrajeResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('RangoKilometraje'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Motor de Cálculo', icon: 'Calculator' },
    listProperties: ['id', 'nombre', 'kmMin', 'kmMax', 'tipoAjuste', 'valorAjuste', 'activo'],
    editProperties: ['nombre', 'kmMin', 'kmMax', 'tipoAjuste', 'valorAjuste', 'aseguradoraId', 'tipoVehiculoId', 'activo'],
    sort: { sortBy: 'kmMin', direction: 'asc' },
  },
};
