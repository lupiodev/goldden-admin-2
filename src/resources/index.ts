import { ResourceWithOptions } from 'adminjs';

// Sistema
import { usuarioResource } from './sistema/usuario.resource';
import { rolResource } from './sistema/rol.resource';
import { usuarioRolResource } from './sistema/usuario-rol.resource';
import { sesionResource } from './sistema/sesion.resource';
import { auditoriaResource } from './sistema/auditoria.resource';
import { empresaConfigResource } from './sistema/empresa-config.resource';

// Motor de Cálculo
import { reglaAjusteTasaResource } from './calculo/regla-ajuste-tasa.resource';
import { componentePrimaResource } from './calculo/componente-prima.resource';
import { rangoKilometrajeResource } from './calculo/rango-kilometraje.resource';
import { rangoAntiguedadResource } from './calculo/rango-antiguedad.resource';
import { derechoPolizaResource } from './calculo/derecho-poliza.resource';
import { planFinanciamientoResource } from './calculo/plan-financiamiento.resource';

// Productos y Coberturas
import { aseguradoraResource } from './productos/aseguradora.resource';
import { productoSeguroResource } from './productos/producto-seguro.resource';
import { categoriaCoberturaResource } from './productos/categoria-cobertura.resource';
import { coberturaSeguroResource } from './productos/cobertura-seguro.resource';
import { productoCoberturaResource } from './productos/producto-cobertura.resource';

// Catálogos
import { tipoVehiculoResource } from './catalogos/tipo-vehiculo.resource';
import { marcaVehiculoResource } from './catalogos/marca-vehiculo.resource';
import { modeloVehiculoResource } from './catalogos/modelo-vehiculo.resource';
import { paisResource, provinciaResource, ciudadResource, parentescoResource, tipoDocumentoResource } from './catalogos/ubicacion.resource';

// Operacional
import { personaResource } from './operacional/persona.resource';
import { cotizacionResource } from './operacional/cotizacion.resource';
import { vendedorResource } from './operacional/vendedor.resource';
import { siniestroResource } from './operacional/siniestro.resource';

export const resources: ResourceWithOptions[] = [
  // Sistema
  empresaConfigResource,
  usuarioResource,
  rolResource,
  usuarioRolResource,
  sesionResource,
  auditoriaResource,

  // Motor de Cálculo
  reglaAjusteTasaResource,
  componentePrimaResource,
  rangoKilometrajeResource,
  rangoAntiguedadResource,
  derechoPolizaResource,
  planFinanciamientoResource,

  // Productos y Coberturas
  aseguradoraResource,
  productoSeguroResource,
  categoriaCoberturaResource,
  coberturaSeguroResource,
  productoCoberturaResource,

  // Catálogos
  tipoVehiculoResource,
  marcaVehiculoResource,
  modeloVehiculoResource,
  paisResource,
  provinciaResource,
  ciudadResource,
  parentescoResource,
  tipoDocumentoResource,

  // Operacional
  personaResource,
  vendedorResource,
  cotizacionResource,
  siniestroResource,
];
