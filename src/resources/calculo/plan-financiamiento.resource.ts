import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const planFinanciamientoResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('PlanFinanciamiento'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Motor de Cálculo', icon: 'Calculator' },
    listProperties: ['id', 'codigo', 'nombre', 'numeroCuotas', 'tipoFinanciamiento', 'tasaInteres', 'activo', 'orden'],
    editProperties: ['codigo', 'nombre', 'numeroCuotas', 'tipoFinanciamiento', 'tasaInteres', 'descripcion', 'activo', 'orden', 'aseguradoraId'],
    sort: { sortBy: 'orden', direction: 'asc' },
  },
};
