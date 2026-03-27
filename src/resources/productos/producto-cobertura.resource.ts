import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const productoCoberturaResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('ProductoCobertura'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Productos y Coberturas', icon: 'Shield' },
    listProperties: ['id', 'productoId', 'coberturaId', 'tipoVehiculoId', 'incluido', 'valorNumerico', 'valorTexto', 'activo'],
    filterProperties: ['productoId', 'coberturaId', 'tipoVehiculoId', 'activo', 'incluido'],
    editProperties: [
      'productoId', 'coberturaId', 'tipoVehiculoId',
      'activo', 'incluido',
      'valorNumerico', 'valorTexto', 'unidad',
      'condicion', 'observaciones',
      'tipoIncremento', 'otroValorCotizacion',
    ],
    showProperties: [
      'id', 'productoId', 'coberturaId', 'tipoVehiculoId',
      'activo', 'incluido',
      'valorNumerico', 'valorTexto', 'unidad',
      'condicion', 'observaciones',
      'tipoIncremento', 'otroValorCotizacion',
      'createdAt', 'updatedAt',
    ],
    properties: {
      condicion: {
        type: 'textarea',
        description: 'Fórmula condicional. Ej: "V.S. > $1200 - 30 DÍAS"',
      },
      observaciones: { type: 'textarea' },
    },
  },
};
