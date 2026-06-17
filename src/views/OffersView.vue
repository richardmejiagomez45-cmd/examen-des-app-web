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

    <!-- Cargando -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-success" role="status"></div>
      <p class="text-muted mt-2">Cargando ofertas...</p>
    </div>

    <template v-else>
      <!-- Sin ofertas -->
      <div v-if="offerCars.length === 0" class="text-center py-5 text-muted">
        <i class="bi bi-tag display-4 d-block mb-2"></i>
        No hay ofertas disponibles en este momento.
      </div>

      <!-- Tarjetas de ofertas -->
      <div class="row g-4">
        <div class="col-sm-6 col-xl-4" v-for="car in offerCars" :key="car.id">
          <div class="card border-0 shadow-sm h-100 offer-card position-relative">

            <!-- Badge descuento -->
            <div class="position-absolute top-0 start-0 m-2" style="z-index:1;">
              <span class="badge bg-danger fs-6 shadow">-{{ car.discount }}% OFF</span>
            </div>

            <img :src="car.imagen" :alt="car.nombre"
                 class="card-img-top" style="height:200px; object-fit:cover;"
                 @error="e => e.target.src='https://placehold.co/300x200?text=KIA'" />

            <div class="card-body d-flex flex-column">
              <span class="badge bg-secondary mb-2 align-self-start">{{ car.categoria }}</span>
              <h5 class="fw-bold">{{ car.nombre }}</h5>
              <p class="text-muted small flex-grow-1">{{ car.descripcion }}</p>

              <!-- Precios -->
              <div class="mt-2">
                <div class="text-decoration-line-through text-muted small">
                  Precio original: ${{ formatPrice(car.precio) }}
                </div>
                <div class="fw-bold fs-4" style="color: var(--kia-red);">
                  ${{ formatPrice(car.discountedPrice) }}
                </div>
                <div class="text-success small fw-semibold">
                  <i class="bi bi-piggy-bank-fill me-1"></i>
                  Ahorro: ${{ formatPrice(car.precio - car.discountedPrice) }}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </template>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { getProducts } from '@/services/productService'

const products = ref([])
const loading  = ref(true)

const discounts = [15, 20, 10, 25, 12, 18]

const offerCars = computed(() => {
  return products.value
    .filter(p => p.oferta)           // campo correcto de MockAPI
    .map((p, i) => {
      const discount = discounts[i % discounts.length]
      return {
        ...p,
        discount,
        discountedPrice: Math.floor(p.precio * (1 - discount / 100))  // campo correcto
      }
    })
})

function formatPrice(price) {
  return Number(price).toLocaleString('es-CO')
}

onMounted(async () => {
  try {
    products.value = await getProducts()
  } catch (error) {
    console.error('Error cargando ofertas:', error)
  } finally {
    loading.value = false
  }
})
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