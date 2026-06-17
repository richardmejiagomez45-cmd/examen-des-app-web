<!--
  NavbarComponent.vue
  Encabezado superior reutilizable con nombre del negocio, usuario logueado y botón logout.
  Props: usuario (String)
  Emits: logout, toggleSidebar
-->
<template>
  <nav class="navbar navbar-dark px-3 py-2 fixed-top" style="background-color: var(--kia-red); z-index: 1050;">
    <div class="d-flex align-items-center gap-3">
      <!-- Toggle sidebar (mobile) -->
      <button class="btn btn-link text-white p-0 fs-4" @click="$emit('toggleSidebar')" title="Menú">
        <i class="bi bi-list"></i>
      </button>
      <!-- Logo y nombre -->
      <span class="navbar-brand mb-0 fw-bold fs-5 d-flex align-items-center gap-2">
        <i class="bi bi-car-front-fill"></i>
        KIA Concesionario
      </span>
    </div>

    <!-- Usuario y logout -->
    <div class="d-flex align-items-center gap-3">
      <span class="text-white d-none d-md-flex align-items-center gap-1">
        <i class="bi bi-person-circle"></i>
        {{ usuario }}
      </span>
      <button class="btn btn-outline-light btn-sm" @click="$emit('logout')">
        <i class="bi bi-box-arrow-right"></i>
        <span class="d-none d-md-inline ms-1">Salir</span>
      </button>
    </div>
  </nav>
</template>

<script setup>
defineProps({
  usuario: {
    type: String,
    default: 'Usuario'
  }
})

defineEmits(['logout', 'toggleSidebar'])
</script>
