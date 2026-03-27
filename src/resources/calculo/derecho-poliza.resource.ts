import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const derechoPolizaResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('DerechoPoliza'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Motor de Cálculo', icon: 'Calculator' },
    listProperties: ['id', 'minPrimaSinImp', 'maxPrimaSinImp', 'valor', 'aseguradoraId', 'activo'],
    editProperties: ['minPrimaSinImp', 'maxPrimaSinImp', 'valor', 'aseguradoraId', 'activo'],
    sort: { sortBy: 'minPrimaSinImp', direction: 'asc' },
  },
};
