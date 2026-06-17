/**
 * router/index.js
 * Configuración de rutas con vue-router.
 * Protege rutas del dashboard verificando autenticación.
 */

import { createRouter, createWebHashHistory } from 'vue-router'
import { isAuthenticated } from '@/services/authService'

import LoginView     from '@/views/LoginView.vue'
import DashboardView from '@/views/DashboardView.vue'
import HomeView      from '@/views/HomeView.vue'
import ProductsView  from '@/views/ProductsView.vue'
import UsersView     from '@/views/UsersView.vue'
import OffersView    from '@/views/OffersView.vue'
import ContactView   from '@/views/ContactView.vue'

const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
    meta: { requiresGuest: true }
  },
  {
    path: '/dashboard',
    component: DashboardView,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        name: 'Home',
        component: HomeView
      },
      {
        path: 'productos',
        name: 'Productos',
        component: ProductsView
      },
      {
        path: 'usuarios',
        name: 'Usuarios',
        component: UsersView
      },
      {
        path: 'ofertas',
        name: 'Ofertas',
        component: OffersView
      },
      {
        path: 'contacto',
        name: 'Contacto',
        component: ContactView
      }
    ]
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

// Guardia de navegación global
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !isAuthenticated()) {
    next('/login')
  } else if (to.meta.requiresGuest && isAuthenticated()) {
    next('/dashboard')
  } else {
    next()
  }
})

export default router