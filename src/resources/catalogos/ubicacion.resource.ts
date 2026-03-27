import { ResourceWithOptions } from 'adminjs';
import { getModelByName } from '@adminjs/prisma';
import { prisma } from '../../prisma';

export const paisResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('Pais'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Catálogos', icon: 'List' },
    listProperties: ['id', 'nombre', 'codigoISO'],
    editProperties: ['nombre', 'codigoISO'],
  },
};

export const provinciaResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('Provincia'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Catálogos', icon: 'List' },
    listProperties: ['id', 'nombre', 'paisId'],
    filterProperties: ['nombre', 'paisId'],
    editProperties: ['nombre', 'paisId'],
  },
};

export const ciudadResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('Ciudad'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Catálogos', icon: 'List' },
    listProperties: ['id', 'nombre', 'provinciaId', 'codigoPostal'],
    filterProperties: ['nombre', 'provinciaId'],
    editProperties: ['nombre', 'provinciaId', 'codigoPostal'],
  },
};

export const parentescoResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('Parentesco'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Catálogos', icon: 'List' },
    listProperties: ['id', 'nombre', 'descripcion'],
    editProperties: ['nombre', 'descripcion'],
  },
};

export const tipoDocumentoResource: ResourceWithOptions = {
  resource: {
    model: getModelByName('TipoDocumentoIdentidad'),
    client: prisma,
  },
  options: {
    navigation: { name: 'Catálogos', icon: 'List' },
    listProperties: ['id', 'nombre', 'codigo', 'activo'],
    editProperties: ['nombre', 'codigo', 'descripcion', 'activo'],
  },
};
