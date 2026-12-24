import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it } from 'vitest';
import { useAuthStore } from './auth';

describe('useAuthStore', () => {
  beforeEach(() => {
    localStorage.clear();
    setActivePinia(createPinia());
  });

  it('login guarda tokens y marca autenticado', () => {
    const store = useAuthStore();

    store.login('access-1', 'refresh-1');

    expect(store.isAuthenticated).toBe(true);
    expect(store.access_token).toBe('access-1');
    expect(store.refresh_token).toBe('refresh-1');
    expect(localStorage.getItem('access_token')).toBe('access-1');
    expect(localStorage.getItem('refresh_token')).toBe('refresh-1');
  });

  it('checkAuth restaura la sesión desde localStorage', () => {
    const store = useAuthStore();
    localStorage.setItem('access_token', 'access-2');
    localStorage.setItem('refresh_token', 'refresh-2');

    store.checkAuth();

    expect(store.isAuthenticated).toBe(true);
    expect(store.access_token).toBe('access-2');
    expect(store.refresh_token).toBe('refresh-2');
  });

  it('checkAuth no autentica sin tokens', () => {
    const store = useAuthStore();

    store.checkAuth();

    expect(store.isAuthenticated).toBe(false);
  });

  it('logout limpia estado y tokens', () => {
    const store = useAuthStore();
    store.login('access-3', 'refresh-3');
    store.setUser({ id: 1, name: 'Ana', username: 'ana' });

    store.logout();

    expect(store.isAuthenticated).toBe(false);
    expect(store.user).toBeNull();
    expect(store.access_token).toBeNull();
    expect(store.refresh_token).toBeNull();
    expect(localStorage.getItem('access_token')).toBeNull();
    expect(localStorage.getItem('refresh_token')).toBeNull();
  });
});
