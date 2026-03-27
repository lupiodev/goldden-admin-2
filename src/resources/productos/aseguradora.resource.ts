import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const aseguradoraResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('Aseguradora'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Productos y Coberturas', icon: 'Shield' },
    listProperties: ['id', 'nombre', 'valPrimaMin', 'porcentajeMin', 'descuentoContado', 'logo'],
    editProperties: ['nombre', 'valPrimaMin', 'porcentajeMin', 'descuentoContado', 'logo'],
    showProperties: ['id', 'nombre', 'valPrimaMin', 'porcentajeMin', 'descuentoContado', 'logo', 'createdAt'],
    properties: {
      logo: {
        description: 'Nombre del archivo de logo. Ej: sweaden.png (subir a public/uploads/logos/)',
      },
    },
  },
};
