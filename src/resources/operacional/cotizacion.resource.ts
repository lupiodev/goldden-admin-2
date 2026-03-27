import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const cotizacionResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('Cotizacion'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Operacional', icon: 'FileText' },
    listProperties: ['id', 'guid', 'tipo', 'estado', 'vendedorId', 'personaId', 'fechaCotizacion', 'fechaExpiracion'],
    filterProperties: ['tipo', 'estado', 'vendedorId', 'personaId', 'fechaCotizacion'],
    showProperties: ['id', 'guid', 'tipo', 'estado', 'vendedorId', 'personaId', 'observaciones', 'fechaCotizacion', 'fechaExpiracion', 'renovacionAuto', 'createdAt'],
    actions: {
      new: { isAccessible: false },
      edit: { isAccessible: false },
      delete: { isAccessible: false },
    },
    sort: { sortBy: 'createdAt', direction: 'desc' },
  },
};
