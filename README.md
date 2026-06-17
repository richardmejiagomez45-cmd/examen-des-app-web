# 🚗 KIA Concesionario — Segundo Parcial

**Desarrollo de Aplicaciones Web · Vue.js 3 + Bootstrap 5**

---

## 📋 Descripción General

Aplicación web modular para la gestión del concesionario **KIA Motors Colombia**. Permite administrar el inventario de vehículos con operaciones CRUD, visualizar ofertas especiales y gestionar contacto con clientes.

> **⚠️ Aviso:** La autenticación de esta aplicación es **solo educativa** y no representa un sistema de autenticación real. Las credenciales se validan contra un archivo JSON local (`usuarios.json`) y la sesión se almacena en `sessionStorage`. No usar en producción.

---

## 👥 Integrantes

| Nombre | Rol |
|--------|-----|
| Richard Mejia Gomez | Desarrollador Frontend / Vue.js |
| [Compañero/a] | Desarrollador Frontend / Bootstrap |

---

## 🗂️ Estructura del Proyecto

```
segundo-parcial-des-app-web/
├── public/                    # Imágenes estáticas (vehículos, banner, login)
├── src/
│   ├── assets/                # Estilos globales adicionales
│   ├── components/            # Componentes reutilizables
│   │   ├── NavbarComponent.vue   ← Barra de navegación superior
│   │   ├── SidebarComponent.vue  ← Menú lateral con rutas
│   │   ├── FooterComponent.vue   ← Pie de página
│   │   └── ProductCardComponent.vue ← Tarjeta de vehículo
│   ├── data/
│   │   ├── productos.json     # Datos iniciales de vehículos (11 modelos)
│   │   └── usuarios.json      # Usuarios para login simulado
│   ├── services/
│   │   ├── authService.js     # Lógica de autenticación simulada
│   │   └── productService.js  # CRUD con LocalStorage
│   ├── views/
│   │   ├── LoginView.vue      # Vista /login
│   │   ├── DashboardView.vue  # Contenedor del dashboard (layout)
│   │   ├── HomeView.vue       # Vista /dashboard (inicio)
│   │   ├── ProductView.vue    # Vista /dashboard/productos (CRUD)
│   │   ├── OffersView.vue     # Vista /dashboard/ofertas
│   │   └── ContactView.vue    # Vista /dashboard/contacto
│   ├── router/
│   │   └── index.js           # Configuración vue-router
│   ├── App.vue                # Punto de entrada con <router-view>
│   └── main.js                # Bootstrap de la aplicación
├── package.json
└── vite.config.js
```

---

## ⚙️ Modularización

### Componentes
Cada componente tiene una responsabilidad única y se comunica mediante `props` y `emit`:

```vue
<!-- Ejemplo: NavbarComponent recibe props y emite eventos -->
<NavbarComponent
  :usuario="currentUser.nombre"
  @logout="handleLogout"
  @toggle-sidebar="sidebarOpen = !sidebarOpen"
/>
```

### Vistas hijas del Dashboard
El `DashboardView.vue` actúa como layout padre. Las vistas hijas se renderizan en `<router-view>` sin recargar el navbar/sidebar:

```
/dashboard          → HomeView
/dashboard/productos → ProductView
/dashboard/ofertas  → OffersView
/dashboard/contacto → ContactView
```

### Rutas protegidas
```javascript
// router/index.js - guardia de navegación
router.beforeEach((to, from, next) => {
  if (to.meta.requiresAuth && !isAuthenticated()) {
    next('/login')       // Redirige si no está autenticado
  } else {
    next()
  }
})
```

---

## 💾 CRUD con LocalStorage

Los productos se precargan desde `products.json` en LocalStorage al iniciar la app, y todas las operaciones CRUD se simulan en LocalStorage:

```javascript
// productService.js

// Inicializar desde JSON
export function initProducts() {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts))
  }
}

// Crear
export function createProduct(product) { ... }

// Leer
export function getProducts() { ... }

// Actualizar
export function updateProduct(id, updatedData) { ... }

// Eliminar
export function deleteProduct(id) { ... }
```

---

## 📡 Ejemplo de Consumo de Datos (API simulada)

```javascript
// En ProductView.vue
import { getProducts, createProduct, updateProduct, deleteProduct } from '@/services/productService'

const products = ref(getProducts())   // Lista reactiva

function saveProduct() {
  if (editMode.value) {
    updateProduct(editId.value, { ...form })
  } else {
    createProduct({ ...form })
  }
  products.value = getProducts()      // Actualiza la UI
}
```

---

## 🔗 Comunicación entre Componentes

### Props (padre → hijo)
```vue
<!-- DashboardView pasa datos a Navbar -->
<NavbarComponent :usuario="currentUser.nombre" />
```

### Emits (hijo → padre)
```vue
<!-- NavbarComponent emite evento al padre -->
<button @click="$emit('logout')">Salir</button>

<!-- DashboardView escucha el evento -->
<NavbarComponent @logout="handleLogout" />
```

---

## 🚀 Instalación y Ejecución

```bash
# Clonar repositorio
git clone https://github.com/[usuario]/segundo-parcial-des-app-web.git
cd segundo-parcial-des-app-web

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build
```

**Credenciales de demo:**
- Usuario: `admin` | Contraseña: `54321`
- Usuario: `vendedor` | Contraseña: `kia2025`

---

## 🎨 Tecnologías

- **Vue.js 3** (Composition API + `<script setup>`)
- **Vue Router 4** (rutas anidadas, guardias de navegación)
- **Bootstrap 5.3** (diseño responsivo)
- **Bootstrap Icons** (iconografía)
- **Vite** (bundler)
- **LocalStorage** (persistencia simulada)

---

© 2025 KIA Concesionario · Proyecto universitario · Ingeniería de Sistemas
