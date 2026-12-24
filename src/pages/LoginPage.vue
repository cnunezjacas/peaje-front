<template>
  <q-page class="flex flex-center bg-gradient">
    <q-card class="login-card shadow-24">
      <q-card-section class="bg-primary text-white q-pa-lg text-center">
        <div class="text-h4 text-weight-bold">Bienvenido</div>
        <div class="text-subtitle1 opacity-80">Por favor, inicia sesión para continuar</div>
      </q-card-section>
      <q-card-section class="q-pa-md">
        <div class="row justify-center q-pb-md">
          <q-img src="/images/logo.svg" width="150px" />
        </div>

        <q-form @submit="onSubmit" class="q-gutter-md">
          <q-input
            v-model="username"
            label="Usuario"
            type="text"
            filled
            lazy-rules
            :rules="[(val) => (val && val.length > 0) || 'Por favor escribe tu usuario']"
          >
            <template v-slot:prepend>
              <q-icon name="person" />
            </template>
          </q-input>

          <q-input
            v-model="password"
            label="Contraseña"
            type="password"
            filled
            lazy-rules
            :rules="[(val) => (val && val.length > 0) || 'Por favor escribe tu contraseña']"
          >
            <template v-slot:prepend>
              <q-icon name="lock" />
            </template>
          </q-input>

          <div class="q-mt-xl">
            <q-btn
              label="Iniciar Sesión"
              type="submit"
              color="primary"
              class="full-width q-py-md text-weight-bold"
              size="lg"
              rounded
              unelevated
            />
          </div>
        </q-form>
      </q-card-section>

      <q-card-section class="text-center q-pb-lg">
        <div class="text-grey-7">
          ¿No tienes una cuenta?
          <span class="text-primary text-weight-medium">Contacta a tu administrador.</span>
        </div>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from 'src/stores/auth';
import { AuthService } from 'src/services/auth.service';
import { useQuasar } from 'quasar';

const username = ref('');
const password = ref('');
const router = useRouter();
const authStore = useAuthStore();
const $q = useQuasar();

const onSubmit = () => {
  // Simulating a login for now
  if (username.value && password.value) {
    AuthService.login(username.value, password.value)
      .then((res) => {
        authStore.login(res.access_token, res.refresh_token);
        void router.push('/');
      })
      .catch((err) => {
        console.log(err);
        $q.notify({
          type: 'negative',
          message: 'Usuario o contraseña incorrectos',
        });
      });
  } else {
    $q.notify({
      type: 'negative',
      message: 'Usuario y contraseña son obligatorios',
    });
  }
};
</script>

<style scoped>
.bg-gradient {
  background: linear-gradient(135deg, #1976d2 0%, #1565c0 100%);
}

.login-card {
  width: 100%;
  max-width: 450px;
  border-radius: 24px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
}

body.body--dark .login-card {
  background: rgba(30, 30, 30, 0.95);
}

.opacity-80 {
  opacity: 0.8;
}

.full-width {
  width: 100%;
}
</style>
