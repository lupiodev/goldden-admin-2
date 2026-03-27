import { ResourceWithOptions, ActionResponse } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const sesionResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('SesionUsuario'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Sistema', icon: 'Settings' },
    listProperties: ['id', 'usuarioId', 'ipAddress', 'valido', 'expiraEn', 'createdAt'],
    filterProperties: ['usuarioId', 'valido', 'ipAddress'],
    showProperties: ['id', 'usuarioId', 'ipAddress', 'userAgent', 'valido', 'expiraEn', 'revocadoEn', 'createdAt'],
    properties: {
      token: { isVisible: false },
    },
    actions: {
      new: { isAccessible: false },
      edit: { isAccessible: false },
      delete: { isAccessible: false },
      revocar: {
        actionType: 'record',
        icon: 'XCircle',
        label: 'Revocar sesión',
        guard: '¿Revocar esta sesión?',
        handler: async (request, response, context): Promise<ActionResponse> => {
          const { record } = context;
          await prisma.sesionUsuario.update({
            where: { id: Number(record?.id()) },
            data: { valido: false, revocadoEn: new Date() },
          });
          return {
            record: record?.toJSON(),
            notice: { message: 'Sesión revocada', type: 'success' },
          };
        },
      },
    },
  },
};
