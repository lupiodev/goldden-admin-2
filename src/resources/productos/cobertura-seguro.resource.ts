import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const coberturaSeguroResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('CoberturaSeguro'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Productos y Coberturas', icon: 'Shield' },
    listProperties: ['id', 'codigo', 'nombre', 'categoriaId', 'tipoValor', 'obligatorio', 'activo', 'orden'],
    filterProperties: ['nombre', 'categoriaId', 'tipoValor', 'obligatorio', 'activo'],
    editProperties: ['codigo', 'nombre', 'descripcion', 'categoriaId', 'tipoValor', 'obligatorio', 'activo', 'orden', 'productoId'],
    showProperties: ['id', 'codigo', 'nombre', 'descripcion', 'categoriaId', 'tipoValor', 'obligatorio', 'activo', 'orden', 'createdAt'],
    sort: { sortBy: 'orden', direction: 'asc' },
  },
};
