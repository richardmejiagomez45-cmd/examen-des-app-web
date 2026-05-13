<!--
  HomeView.vue
  Vista principal del dashboard — muestra banner, estadísticas y vehículos destacados.
-->
<template>
  <div>
    <!-- Banner hero -->
    <div class="banner-hero position-relative d-flex align-items-center justify-content-center text-center text-white">
      <div class="banner-overlay"></div>
      <div class="position-relative z-2 px-4">
        <h1 class="display-5 fw-bold mb-3">Descubre el poder de KIA</h1>
        <p class="lead mb-4">Diseño, tecnología y rendimiento en un solo lugar</p>
        <router-link to="/dashboard/productos" class="btn btn-danger btn-lg fw-bold px-5">
          <i class="bi bi-car-front-fill me-2"></i>Ver Vehículos
        </router-link>
      </div>
    </div>

    <div class="container-fluid px-4 py-4">
      <!-- Tarjetas de estadísticas -->
      <div class="row g-3 mb-4">
        <div class="col-sm-6 col-xl-3" v-for="stat in stats" :key="stat.label">
          <div class="card border-0 shadow-sm h-100">
            <div class="card-body d-flex align-items-center gap-3">
              <div class="stat-icon rounded-circle d-flex align-items-center justify-content-center flex-shrink-0"
                   :style="{ backgroundColor: stat.color + '20' }">
                <i :class="['bi', stat.icon, 'fs-4']" :style="{ color: stat.color }"></i>
              </div>
              <div>
                <div class="fw-bold fs-4">{{ stat.value }}</div>
                <div class="text-muted small">{{ stat.label }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Vehículos destacados -->
      <h4 class="fw-bold mb-3">
        <i class="bi bi-star-fill text-warning me-2"></i>Vehículos Destacados
      </h4>
      <div class="row g-4">
        <div class="col-sm-6 col-lg-4" v-for="car in featuredCars" :key="car.id">
          <ProductCardComponent :product="car" :show-actions="false" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import ProductCardComponent from '@/components/ProductCardComponent.vue'
import { getProducts } from '@/services/productService'

const products = getProducts()
const featuredCars = computed(() => products.slice(0, 3))

const stats = computed(() => {
  const total = products.length
  const inStock = products.filter(p => p.stock > 0).length
  const offers = products.filter(p => p.offer).length
  const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0)

  return [
    { label: 'Modelos disponibles', value: total,        icon: 'bi-car-front-fill', color: '#bb162b' },
    { label: 'En inventario',       value: inStock,      icon: 'bi-box-seam',       color: '#0d6efd' },
    { label: 'En oferta',           value: offers,       icon: 'bi-tag-fill',       color: '#198754' },
    { label: 'Valor inventario',    value: '$' + (totalValue / 1e9).toFixed(1) + 'B', icon: 'bi-currency-dollar', color: '#fd7e14' }
  ]
})
</script>

<style scoped>
.banner-hero {
  height: 320px;
  background-image: url('/banner.webp');
  background-size: cover;
  background-position: center;
}

.banner-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.5);
}

.stat-icon {
  width: 52px;
  height: 52px;
}
</style>
