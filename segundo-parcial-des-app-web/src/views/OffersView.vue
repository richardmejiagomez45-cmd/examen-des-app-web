<!--
  OffersView.vue
  Vista de ofertas especiales — muestra vehículos marcados como oferta con descuento simulado.
-->
<template>
  <div class="container-fluid px-4 py-4">
    <h3 class="fw-bold mb-1">
      <i class="bi bi-tag-fill me-2 text-success"></i>Ofertas Especiales KIA
    </h3>
    <p class="text-muted mb-4 small">Descuentos exclusivos en vehículos seleccionados</p>

    <div class="row g-4">
      <div class="col-sm-6 col-xl-4" v-for="car in offerCars" :key="car.id">
        <div class="card border-0 shadow-sm h-100 offer-card">
          <!-- Badge descuento -->
          <div class="position-absolute top-0 start-0 m-2 z-1">
            <span class="badge bg-danger fs-6 shadow">-{{ car.discount }}% OFF</span>
          </div>
          <img :src="car.image" :alt="car.name"
               class="card-img-top" style="height: 200px; object-fit:cover;"
               @error="e => e.target.src='https://via.placeholder.com/300x200?text=KIA'" />
          <div class="card-body d-flex flex-column">
            <span class="badge bg-secondary mb-2 align-self-start">{{ car.category }}</span>
            <h5 class="fw-bold">{{ car.name }}</h5>
            <p class="text-muted small flex-grow-1">{{ car.description }}</p>
            <!-- Precios -->
            <div class="mt-2">
              <div class="text-decoration-line-through text-muted small">
                Precio original: ${{ formatPrice(car.price) }}
              </div>
              <div class="fw-bold fs-4" style="color: var(--kia-red);">
                ${{ formatPrice(car.discountedPrice) }}
              </div>
              <div class="text-success small fw-semibold">
                <i class="bi bi-piggy-bank-fill me-1"></i>
                Ahorro: ${{ formatPrice(car.price - car.discountedPrice) }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-if="offerCars.length === 0" class="text-center py-5 text-muted">
      <i class="bi bi-tag display-4 d-block mb-2"></i>
      No hay ofertas disponibles en este momento.
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { getProducts } from '@/services/productService'

const products = getProducts()

const offerCars = computed(() => {
  // Asignar descuentos fijos por ID para que no cambien al re-renderizar
  const discounts = [15, 20, 10, 25, 12, 18]
  return products
    .filter(p => p.offer)
    .map((p, i) => {
      const discount = discounts[i % discounts.length]
      return {
        ...p,
        discount,
        discountedPrice: Math.floor(p.price * (1 - discount / 100))
      }
    })
})

function formatPrice(price) {
  return Number(price).toLocaleString('es-CO')
}
</script>

<style scoped>
.offer-card {
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.offer-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 28px rgba(0,0,0,0.15) !important;
}
</style>
