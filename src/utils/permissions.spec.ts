import { describe, expect, it } from 'vitest';
import { hasAnyRole } from './permissions';

describe('hasAnyRole', () => {
  it('permite el acceso cuando no hay roles exigidos', () => {
    expect(hasAnyRole(undefined, undefined)).toBe(true);
    expect(hasAnyRole([], [])).toBe(true);
  });

  it('niega el acceso si se exigen roles y el usuario no tiene', () => {
    expect(hasAnyRole(['admin'], [])).toBe(false);
    expect(hasAnyRole(['admin'], undefined)).toBe(false);
    expect(hasAnyRole(['admin'], ['operador'])).toBe(false);
  });

  it('permite el acceso si el usuario tiene alguno de los roles exigidos', () => {
    expect(hasAnyRole(['admin', 'supervisor'], ['supervisor'])).toBe(true);
    expect(hasAnyRole(['admin'], ['admin'])).toBe(true);
  });
});
