import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const empresaConfigResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('EmpresaConfig'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Sistema', icon: 'Settings' },
    listProperties: ['id', 'nombre', 'correo', 'telefono', 'activo'],
    editProperties: ['nombre', 'slogan', 'logo', 'direccion', 'ciudad', 'pais', 'telefono', 'celular', 'correo', 'sitioWeb', 'activo'],
    showProperties: ['id', 'nombre', 'slogan', 'logo', 'direccion', 'ciudad', 'pais', 'telefono', 'celular', 'correo', 'sitioWeb', 'activo'],
  },
};
