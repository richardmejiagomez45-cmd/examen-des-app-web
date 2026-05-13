<!--
  FooterComponent.vue
  Pie de página reutilizable con derechos reservados.
-->
<template>
  <footer class="footer text-center text-white py-3 mt-auto" style="background-color: var(--kia-dark);">
    <div class="container-fluid">
      <p class="mb-1">
        <i class="bi bi-car-front-fill me-1"></i>
        © {{ year }} KIA Concesionario — Todos los derechos reservados
      </p>
      <small class="text-secondary">
        Proyecto universitario · Ingeniería de Sistemas · Desarrollo de Aplicaciones Web
      </small>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>
