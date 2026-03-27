import { ResourceWithOptions, ActionResponse } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const personaResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('Persona'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Operacional', icon: 'User' },
    listProperties: ['id', 'nombre', 'apellidos', 'correo', 'telefono', 'estadoCliente', 'segmento', 'createdAt'],
    filterProperties: ['nombre', 'apellidos', 'correo', 'estadoCliente', 'origenLead', 'segmento'],
    showProperties: [
      'id', 'tipoPersona', 'nombre', 'apellidos', 'numeroDocumento',
      'correo', 'telefono', 'estadoCliente', 'origenLead', 'segmento',
      'scoreCliente', 'fechaConversion', 'vendedorAsignado', 'createdAt',
    ],
    actions: {
      new: { isAccessible: false },
      edit: { isAccessible: false },
      delete: { isAccessible: false },
      activarCliente: {
        actionType: 'record',
        icon: 'CheckCircle',
        label: 'Activar como Cliente',
        guard: '¿Cambiar estado a CLIENTE_ACTIVO?',
        isVisible: (context) => context.record?.param('estadoCliente') !== 'CLIENTE_ACTIVO',
        handler: async (request, response, context): Promise<ActionResponse> => {
          const { record } = context;
          await prisma.persona.update({
            where: { id: Number(record?.id()) },
            data: { estadoCliente: 'CLIENTE_ACTIVO', fechaConversion: new Date() },
          });
          return {
            record: record?.toJSON(),
            notice: { message: 'Persona activada como Cliente', type: 'success' },
          };
        },
      },
    },
    sort: { sortBy: 'createdAt', direction: 'desc' },
  },
};
