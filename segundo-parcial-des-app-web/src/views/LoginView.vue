<!--
  LoginView.vue
  Vista de inicio de sesión.
  Valida credenciales contra usuarios.json (solo educativo, no para producción).
-->
<template>
  <div class="login-page d-flex justify-content-center align-items-center min-vh-100">
    <!-- Overlay oscuro -->
    <div class="login-overlay"></div>

    <!-- Card de login -->
    <div class="login-card card shadow-lg p-4 p-md-5" style="width: 100%; max-width: 420px; z-index: 2;">
      <!-- Logo -->
      <div class="text-center mb-4">
        <i class="bi bi-car-front-fill display-4" style="color: var(--kia-red);"></i>
        <h2 class="fw-bold mt-2 text-dark">KIA Concesionario</h2>
        <p class="text-muted small">Panel de administración</p>
      </div>

      <!-- Alerta de error con Bootstrap -->
      <div v-if="errorMsg" class="alert alert-danger d-flex align-items-center gap-2" role="alert">
        <i class="bi bi-exclamation-triangle-fill"></i>
        <span>{{ errorMsg }}</span>
      </div>

      <!-- Formulario -->
      <form @submit.prevent="handleLogin" novalidate>
        <!-- Usuario -->
        <div class="mb-3">
          <label class="form-label fw-semibold">
            <i class="bi bi-person me-1"></i>Usuario
          </label>
          <input
            v-model="form.username"
            type="text"
            class="form-control"
            :class="{ 'is-invalid': submitted && !form.username }"
            placeholder="Ingresa tu usuario"
            autocomplete="username"
          />
          <div class="invalid-feedback">El usuario es requerido.</div>
        </div>

        <!-- Contraseña -->
        <div class="mb-4">
          <label class="form-label fw-semibold">
            <i class="bi bi-lock me-1"></i>Contraseña
          </label>
          <div class="input-group">
            <input
              v-model="form.password"
              :type="showPass ? 'text' : 'password'"
              class="form-control"
              :class="{ 'is-invalid': submitted && !form.password }"
              placeholder="Ingresa tu contraseña"
              autocomplete="current-password"
            />
            <button type="button" class="btn btn-outline-secondary" @click="showPass = !showPass">
              <i :class="showPass ? 'bi-eye-slash' : 'bi-eye'" class="bi"></i>
            </button>
            <div class="invalid-feedback">La contraseña es requerida.</div>
          </div>
        </div>

        <!-- Botón submit -->
        <button
          type="submit"
          class="btn w-100 fw-bold py-2 text-white"
          style="background-color: var(--kia-red);"
          :disabled="loading"
        >
          <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
          <i v-else class="bi bi-box-arrow-in-right me-2"></i>
          Ingresar
        </button>
      </form>

      <!-- Credenciales de demo -->
      <div class="mt-4 p-3 bg-light rounded border">
        <p class="small text-muted mb-1 fw-semibold">
          <i class="bi bi-info-circle me-1"></i>Credenciales de demo:
        </p>
        <code class="small d-block">Usuario: admin | Contraseña: 54321</code>

      </div>

      <!-- Aviso educativo -->
      <p class="text-center text-muted mt-3" style="font-size: 0.72rem;">
        ⚠️ Autenticación simulada — solo con fines educativos
      </p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { login } from '@/services/authService'

const router = useRouter()

const form = ref({ username: '', password: '' })
const errorMsg = ref('')
const loading = ref(false)
const submitted = ref(false)
const showPass = ref(false)

async function handleLogin() {
  submitted.value = true
  errorMsg.value = ''

  if (!form.value.username || !form.value.password) return

  loading.value = true

  // Simular pequeña demora de red
  await new Promise(r => setTimeout(r, 600))

  const result = login(form.value.username, form.value.password)

  if (result.success) {
    router.push('/dashboard')
  } else {
    errorMsg.value = result.message
  }

  loading.value = false
}
</script>

<style scoped>
.login-page {
  background-image: url('/login.avif');
  background-size: cover;
  background-position: center;
  position: relative;
}

.login-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  z-index: 1;
}

.login-card {
  border-radius: 16px;
  border: none;
}
</style>
