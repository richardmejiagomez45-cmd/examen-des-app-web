<!--
  ContactView.vue
  Vista de contacto con formulario validado y retroalimentación visual con Bootstrap.
-->
<template>
  <div class="container-fluid px-4 py-4">
    <h3 class="fw-bold mb-1">
      <i class="bi bi-envelope-fill me-2 text-danger"></i>Contáctanos
    </h3>
    <p class="text-muted mb-4 small">Nuestro equipo te responderá a la brevedad posible</p>

    <div class="row g-4">
      <!-- Formulario -->
      <div class="col-lg-7">
        <div class="card border-0 shadow-sm p-4">
          <!-- Alerta de éxito -->
          <div v-if="success" class="alert alert-success d-flex align-items-center gap-2 mb-4" role="alert">
            <i class="bi bi-check-circle-fill fs-5"></i>
            <div>
              <strong>¡Mensaje enviado!</strong> Te contactaremos pronto. ✅
            </div>
          </div>

          <form @submit.prevent="handleSubmit" novalidate>
            <div class="row g-3">
              <div class="col-md-6">
                <label class="form-label fw-semibold">Nombre *</label>
                <input v-model="form.nombre" type="text" class="form-control"
                       :class="{ 'is-invalid': errors.nombre }" placeholder="Tu nombre completo" />
                <div class="invalid-feedback">{{ errors.nombre }}</div>
              </div>
              <div class="col-md-6">
                <label class="form-label fw-semibold">Correo electrónico *</label>
                <input v-model="form.correo" type="email" class="form-control"
                       :class="{ 'is-invalid': errors.correo }" placeholder="correo@ejemplo.com" />
                <div class="invalid-feedback">{{ errors.correo }}</div>
              </div>
              <div class="col-12">
                <label class="form-label fw-semibold">Teléfono</label>
                <input v-model="form.telefono" type="tel" class="form-control" placeholder="+57 300 000 0000" />
              </div>
              <div class="col-12">
                <label class="form-label fw-semibold">Vehículo de interés</label>
                <select v-model="form.vehiculo" class="form-select">
                  <option value="">No especificado</option>
                  <option v-for="p in products" :key="p.id" :value="p.name">{{ p.name }}</option>
                </select>
              </div>
              <div class="col-12">
                <label class="form-label fw-semibold">Mensaje *</label>
                <textarea v-model="form.mensaje" class="form-control"
                          :class="{ 'is-invalid': errors.mensaje }"
                          rows="4" placeholder="Escribe tu consulta o comentario..."></textarea>
                <div class="invalid-feedback">{{ errors.mensaje }}</div>
              </div>
              <div class="col-12">
                <button type="submit" class="btn btn-danger w-100 fw-bold py-2" :disabled="sending">
                  <span v-if="sending" class="spinner-border spinner-border-sm me-2"></span>
                  <i v-else class="bi bi-send-fill me-2"></i>
                  {{ sending ? 'Enviando...' : 'Enviar mensaje' }}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <!-- Info de contacto -->
      <div class="col-lg-5">
        <div class="card border-0 shadow-sm p-4 h-100">
          <h5 class="fw-bold mb-4">
            <i class="bi bi-geo-alt-fill text-danger me-2"></i>Información de contacto
          </h5>
          <div class="d-flex flex-column gap-3">
            <div v-for="info in contactInfo" :key="info.label" class="d-flex align-items-start gap-3">
              <div class="contact-icon rounded-circle d-flex align-items-center justify-content-center flex-shrink-0">
                <i :class="['bi', info.icon, 'text-danger']"></i>
              </div>
              <div>
                <div class="fw-semibold small text-muted">{{ info.label }}</div>
                <div>{{ info.value }}</div>
              </div>
            </div>
          </div>

          <!-- Horario -->
          <div class="mt-4 p-3 bg-light rounded">
            <h6 class="fw-bold mb-2">
              <i class="bi bi-clock-fill text-danger me-2"></i>Horario de atención
            </h6>
            <div class="small">
              <div class="d-flex justify-content-between"><span>Lunes - Viernes</span><strong>8:00am - 6:00pm</strong></div>
              <div class="d-flex justify-content-between"><span>Sábados</span><strong>9:00am - 2:00pm</strong></div>
              <div class="d-flex justify-content-between text-muted"><span>Domingos</span><span>Cerrado</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { getProducts } from '@/services/productService'

const products = getProducts()
const success = ref(false)
const sending = ref(false)

const form = reactive({
  nombre: '', correo: '', telefono: '', vehiculo: '', mensaje: ''
})

const errors = reactive({ nombre: '', correo: '', mensaje: '' })

const contactInfo = [
  { icon: 'bi-geo-alt-fill',   label: 'Dirección',  value: 'Cra. 15 #93-47, Bogotá, Colombia' },
  { icon: 'bi-telephone-fill', label: 'Teléfono',   value: '+57 (1) 123-4567' },
  { icon: 'bi-envelope-fill',  label: 'Email',      value: 'info@kiaconcesionario.co' },
  { icon: 'bi-whatsapp',       label: 'WhatsApp',   value: '+57 300 123 4567' }
]

function validate() {
  errors.nombre = !form.nombre.trim() ? 'El nombre es requerido.' : ''
  errors.correo = !form.correo.trim() ? 'El correo es requerido.'
               : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo) ? 'Correo inválido.' : ''
  errors.mensaje = !form.mensaje.trim() ? 'El mensaje es requerido.' : ''
  return !errors.nombre && !errors.correo && !errors.mensaje
}

async function handleSubmit() {
  if (!validate()) return
  sending.value = true
  await new Promise(r => setTimeout(r, 800))
  sending.value = false
  success.value = true
  Object.assign(form, { nombre:'', correo:'', telefono:'', vehiculo:'', mensaje:'' })
  setTimeout(() => { success.value = false }, 5000)
}
</script>

<style scoped>
.contact-icon {
  width: 40px;
  height: 40px;
  background: #fff0f1;
  border: 1px solid #f5c6cb;
}
</style>
