<!--
  DashboardView.vue
  Vista contenedora del dashboard.
  Integra Navbar, Sidebar y router-view para las vistas hijas.
  El menú se mantiene visible al cambiar de ruta hija.
-->
<template>
  <div class="dashboard-wrapper">
    <!-- Navbar superior (componente reutilizable) -->
    <NavbarComponent
      :usuario="currentUser?.nombre || 'Usuario'"
      @logout="handleLogout"
      @toggle-sidebar="sidebarOpen = !sidebarOpen"
    />

    <!-- Sidebar (componente reutilizable) -->
    <SidebarComponent
      :is-open="sidebarOpen"
      @close="sidebarOpen = false"
    />

    <!-- Contenido principal -->
    <main class="main-content">
      <!-- router-view renderiza la vista hija activa -->
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>

      <!-- Footer (componente reutilizable) -->
      <FooterComponent />
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import NavbarComponent from '@/components/NavbarComponent.vue'
import SidebarComponent from '@/components/SidebarComponent.vue'
import FooterComponent from '@/components/FooterComponent.vue'
import { getCurrentUser, logout } from '@/services/authService'

const router = useRouter()
const sidebarOpen = ref(false)
const currentUser = ref(null)

onMounted(() => {
  currentUser.value = getCurrentUser()
  // En desktop, sidebar siempre abierto
  sidebarOpen.value = window.innerWidth >= 768
})

function handleLogout() {
  logout()
  router.push('/login')
}
</script>

<style scoped>
.dashboard-wrapper {
  display: flex;
  min-height: 100vh;
}

.main-content {
  margin-left: 260px;    /* ancho del sidebar */
  margin-top: 56px;      /* altura del navbar */
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: #f8f9fa;
  min-height: calc(100vh - 56px);
}

/* Transición suave entre vistas */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* En móvil, el main ocupa todo el ancho */
@media (max-width: 767px) {
  .main-content {
    margin-left: 0;
  }
}
</style>
