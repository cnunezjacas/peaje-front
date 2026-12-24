export type RoleList = readonly string[] | undefined;

/**
 * Devuelve true si el usuario cumple los roles exigidos.
 * Sin roles exigidos, el acceso es libre. Con roles exigidos, el usuario
 * necesita al menos uno de ellos.
 */
export function hasAnyRole(required: RoleList, userRoles: RoleList): boolean {
  if (!required || required.length === 0) return true;
  if (!userRoles || userRoles.length === 0) return false;
  return required.some((role) => userRoles.includes(role));
}
