/**
 * main.js - Punto de entrada principal de la aplicación Vue.js
 */
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { initProducts } from './services/productService'

// Bootstrap CSS y Bootstrap Icons
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

// Inicializar productos en LocalStorage (primera carga)
initProducts()

const app = createApp(App)
app.use(router)
app.mount('#app')
