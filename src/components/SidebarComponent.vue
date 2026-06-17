<!--
  SidebarComponent.vue
  Menú lateral reutilizable con las rutas disponibles del dashboard.
  Props: isOpen (Boolean)
  Emits: close
-->
<template>
  <!-- Overlay para móvil -->
  <div v-if="isOpen" class="sidebar-overlay d-md-none" @click="$emit('close')"></div>

  <aside :class="['sidebar', { 'sidebar-open': isOpen }]">
    <!-- Logo -->
    <div class="sidebar-header px-4 py-3 border-bottom border-danger">
      <div class="d-flex align-items-center gap-2">
        <i class="bi bi-car-front-fill text-danger fs-4"></i>
        <span class="fw-bold text-white fs-5">KIA</span>
      </div>
      <small class="text-secondary">Panel de gestión</small>
    </div>

    <!-- Navegación -->
    <nav class="sidebar-nav py-2">
      <router-link
        v-for="item in menuItems"
        :key="item.route"
        :to="item.route"
        class="nav-item d-flex align-items-center gap-3 px-4 py-3 text-decoration-none"
        active-class="nav-active"
        @click="$emit('close')"
      >
        <i :class="['bi', item.icon, 'fs-5']"></i>
        <span>{{ item.label }}</span>
      </router-link>
    </nav>

    <!-- Footer del sidebar -->
    <div class="sidebar-bottom px-4 py-3 mt-auto">
      <small class="text-secondary d-flex align-items-center gap-1">
        <i class="bi bi-info-circle"></i>
        KIA Motors Colombia
      </small>
    </div>
  </aside>
</template>

<script setup>
defineProps({
  isOpen: {
    type: Boolean,
    default: false
  }
})

defineEmits(['close'])

const menuItems = [
  { route: '/dashboard',          icon: 'bi-house-fill',       label: 'Inicio' },
  { route: '/dashboard/productos', icon: 'bi-car-front-fill',   label: 'Productos' },
  { route: '/dashboard/ofertas',  icon: 'bi-tag-fill',          label: 'Ofertas' },
  { route: '/dashboard/usuarios', icon: 'bi-people-fill',       label: 'Usuarios' },
  { route: '/dashboard/contacto', icon: 'bi-envelope-fill',     label: 'Contacto' }
]
</script>

<style scoped>
.sidebar {
  position: fixed;
  left: -260px;
  top: 0;
  width: 260px;
  height: 100vh;
  background: var(--kia-dark);
  transition: left 0.3s ease;
  z-index: 1040;
  display: flex;
  flex-direction: column;
  box-shadow: 4px 0 15px rgba(0,0,0,0.3);
}

.sidebar-open {
  left: 0;
}

.sidebar-header {
  padding-top: 70px !important; /* espacio debajo del navbar */
}

.nav-item {
  color: #adb5bd;
  border-left: 3px solid transparent;
  transition: all 0.2s ease;
  font-size: 0.95rem;
}

.nav-item:hover {
  background: rgba(187, 22, 43, 0.15);
  color: #fff;
  border-left-color: var(--kia-red);
}

.nav-active {
  background: rgba(187, 22, 43, 0.25) !important;
  color: #fff !important;
  border-left-color: var(--kia-red) !important;
}

.sidebar-bottom {
  border-top: 1px solid #3a3a3a;
}

.sidebar-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.5);
  z-index: 1039;
}

/* En desktop el sidebar siempre visible */
@media (min-width: 768px) {
  .sidebar {
    left: 0;
  }
}
</style>