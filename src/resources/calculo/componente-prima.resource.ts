import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const componentePrimaResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('ComponentePrima'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Motor de Cálculo', icon: 'Calculator' },
    listProperties: ['id', 'codigo', 'nombre', 'tipoCalculo', 'valor', 'baseCalculo', 'obligatorio', 'activo', 'orden'],
    filterProperties: ['codigo', 'activo', 'tipoCalculo', 'baseCalculo'],
    editProperties: ['codigo', 'nombre', 'descripcion', 'tipoCalculo', 'valor', 'baseCalculo', 'obligatorio', 'orden', 'visibleEnUI', 'afectaIVA', 'aplicaSeguro', 'paisId', 'aseguradoraId', 'activo'],
    showProperties: ['id', 'codigo', 'nombre', 'descripcion', 'tipoCalculo', 'valor', 'baseCalculo', 'obligatorio', 'orden', 'visibleEnUI', 'afectaIVA', 'aplicaSeguro', 'activo', 'createdAt'],
    sort: { sortBy: 'orden', direction: 'asc' },
  },
};
