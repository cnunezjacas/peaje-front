import { Notify } from 'quasar';

export function useNotify() {
  const notify_error = (msj: string): void => {
    Notify.create({
      color: 'negative',
      icon: 'error',
      message: msj,
      position: 'bottom',
      timeout: 3000,
    });
  };

  const notify_success = (msj: string): void => {
    Notify.create({
      color: 'positive', // color verde para éxito
      icon: 'check_circle',
      message: msj,
      position: 'top',
      timeout: 3000,
    });
  };

  const notify_warning = (msj: string): void => {
    Notify.create({
      color: 'warning',
      icon: 'error',
      message: msj,
      position: 'top',
      timeout: 3000,
    });
  };

  return { notify_error, notify_success, notify_warning };
}
