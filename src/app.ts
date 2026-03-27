import 'dotenv/config';
import AdminJS from 'adminjs';
import AdminJSExpress from '@adminjs/express';
import { Database, Resource, getModelByName } from '@adminjs/prisma';
import express from 'express';
import session from 'express-session';

import { authenticate } from './auth';
import { resources } from './resources';

// Registrar el adapter de Prisma en AdminJS
AdminJS.registerAdapter({ Database, Resource });

const PORT = Number(process.env.ADMIN_PORT) || 3001;
const SESSION_SECRET = process.env.SESSION_SECRET || 'goldden-admin-secret';

async function bootstrap() {
  const admin = new AdminJS({
    resources,
    rootPath: '/admin',
    branding: {
      companyName: 'Goldden Admin',
      favicon: '/public/favicon.ico',
      withMadeWithLove: false,
    },
    locale: {
      language: 'es',
      availableLanguages: ['es'],
      translations: {
        es: {
          actions: {
            new: 'Crear nuevo',
            edit: 'Editar',
            show: 'Ver detalle',
            delete: 'Eliminar',
            list: 'Listar',
            search: 'Buscar',
          },
          buttons: {
            save: 'Guardar',
            addNewItem: 'Agregar elemento',
            filter: 'Filtrar',
            resetFilter: 'Limpiar filtros',
            logout: 'Cerrar sesión',
            login: 'Ingresar',
            confirmRemovalMany_one: 'Confirmar eliminación de {{count}} registro',
            confirmRemovalMany_other: 'Confirmar eliminación de {{count}} registros',
          },
          labels: {
            navigation: 'Navegación',
            pages: 'Páginas',
            selectedRecords: '{{count}} seleccionados',
            filters: 'Filtros',
            adminVersion: 'Admin v{{version}}',
            appVersion: 'Goldden v1.0',
          },
        },
      },
    },
  });

  const app = express();

  // Servir archivos estáticos del public de goldden-api
  app.use('/public', express.static(process.env.UPLOADS_PATH || '../goldden-api/public'));

  const adminRouter = AdminJSExpress.buildAuthenticatedRouter(
    admin,
    {
      authenticate,
      cookieName: process.env.ADMIN_COOKIE_NAME || 'goldden_admin_session',
      cookiePassword: SESSION_SECRET,
    },
    null,
    {
      secret: SESSION_SECRET,
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 8 * 60 * 60 * 1000, // 8 horas
      },
    },
  );

  app.use(admin.options.rootPath, adminRouter);

  // Redirigir / → /admin
  app.get('/', (req, res) => {
    res.redirect('/admin');
  });

  app.listen(PORT, () => {
    console.log(`\n🚀 Goldden Admin corriendo en http://localhost:${PORT}/admin`);
    console.log(`   Entorno: ${process.env.NODE_ENV || 'development'}\n`);
  });
}

bootstrap().catch((err) => {
  console.error('Error al iniciar goldden-admin:', err);
  process.exit(1);
});
