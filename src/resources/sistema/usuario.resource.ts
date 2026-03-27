import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import bcrypt from 'bcrypt';
import { prisma } from '../../prisma';

const hashPasswordHook = async (request: any) => {
  if (request.payload?.password) {
    request.payload.passwordHash = await bcrypt.hash(request.payload.password, 10);
    delete request.payload.password;
  }
  return request;
};

export const usuarioResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('Usuario'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Sistema', icon: 'Settings' },
    listProperties: ['id', 'nombreCompleto', 'email', 'username', 'activo', 'ultimoAcceso', 'createdAt'],
    filterProperties: ['nombreCompleto', 'email', 'activo'],
    editProperties: ['username', 'email', 'nombreCompleto', 'password', 'recibeNotificaciones', 'activo'],
    showProperties: ['id', 'username', 'email', 'nombreCompleto', 'activo', 'ultimoAcceso', 'recibeNotificaciones', 'createdAt', 'updatedAt'],
    properties: {
      passwordHash: { isVisible: false },
      password: {
        type: 'password',
        isVisible: { list: false, show: false, filter: false, edit: true },
      },
      activo: { isVisible: true },
      ultimoAcceso: { isVisible: { list: true, show: true, filter: true, edit: false } },
    },
    actions: {
      new: {
        before: [hashPasswordHook],
      },
      edit: {
        before: [hashPasswordHook],
      },
    },
  },
};
