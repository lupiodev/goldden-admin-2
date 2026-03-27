import bcrypt from 'bcrypt';
import { prisma } from './prisma';

/**
 * Autentica un usuario contra la tabla Usuario de goldden-api.
 * Solo permite acceso a usuarios con rol ADMIN activo.
 */
export async function authenticate(
  email: string,
  password: string,
): Promise<{ email: string; title: string } | null> {
  const usuario = await prisma.usuario.findFirst({
    where: {
      email,
      activo: true,
      deletedAt: null,
    },
    include: {
      roles: {
        where: { activo: true, deletedAt: null },
        include: { rol: true },
      },
    },
  });

  if (!usuario) return null;

  const esAdmin = usuario.roles.some((ur) => ur.rol.nombre === 'ADMIN');
  if (!esAdmin) return null;

  const passwordValido = await bcrypt.compare(password, usuario.passwordHash);
  if (!passwordValido) return null;

  // Actualizar último acceso
  await prisma.usuario.update({
    where: { id: usuario.id },
    data: { ultimoAcceso: new Date() },
  });

  return {
    email: usuario.email,
    title: usuario.nombreCompleto,
  };
}
