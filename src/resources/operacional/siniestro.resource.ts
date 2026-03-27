import { ResourceWithOptions, ActionResponse } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const siniestroResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('Siniestro'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Operacional', icon: 'AlertTriangle' },
    listProperties: ['id', 'numeroSiniestro', 'polizaId', 'estado', 'fechaOcurrencia', 'montoReclamado', 'montoAprobado'],
    filterProperties: ['estado', 'polizaId', 'fechaOcurrencia'],
    showProperties: ['id', 'numeroSiniestro', 'polizaId', 'estado', 'descripcion', 'lugarOcurrencia', 'montoReclamado', 'montoAprobado', 'observaciones', 'fechaOcurrencia', 'fechaReporte'],
    actions: {
      new: { isAccessible: false },
      delete: { isAccessible: false },
      edit: {
        // Solo permite cambiar estado y observaciones
        properties: ['estado', 'observaciones', 'montoAprobado'],
      },
    },
    sort: { sortBy: 'fechaReporte', direction: 'desc' },
  },
};
