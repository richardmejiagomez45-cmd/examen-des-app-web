<!--
  ProductCardComponent.vue
  Tarjeta individual de producto reutilizable.
  Props: product (Object), showActions (Boolean)
  Emits: edit, delete, details
-->
<template>
  <div class="card h-100 shadow-sm border-0 product-card">
    <!-- Badge de oferta -->
    <span v-if="product.oferta" class="badge bg-danger position-absolute top-0 end-0 m-2">
      <i class="bi bi-tag-fill me-1"></i>Oferta
    </span>

    <!-- Imagen -->
    <img
      :src="imageSrc"
      :alt="product.nombre"
      class="card-img-top product-img"
      @error="handleImageError"
    />

    <!-- Cuerpo -->
    <div class="card-body d-flex flex-column">
      <!-- Categoría -->
      <span class="badge bg-secondary mb-2 align-self-start">{{ product.categoria }}</span>

      <h5 class="card-title fw-bold text-dark">{{ product.nombre }}</h5>
      <p class="card-text text-muted small flex-grow-1">{{ product.descripcion }}</p>

      <!-- Stock -->
      <div class="d-flex align-items-center gap-1 mb-2">
        <i class="bi bi-box-seam text-secondary small"></i>
        <small :class="product.stock > 5 ? 'text-success' : 'text-warning fw-bold'">
          {{ product.stock }} en stock
        </small>
      </div>

      <!-- Precio -->
      <p class="fs-5 fw-bold mb-3" style="color: var(--kia-red);">
        ${{ formatPrice(product.precio) }}
      </p>

      <!-- Botones de acción -->
      <div v-if="showActions" class="d-flex gap-2 mt-auto">
        <button class="btn btn-outline-primary btn-sm flex-fill" @click="$emit('details', product)">
          <i class="bi bi-eye me-1"></i>Ver
        </button>
        <button class="btn btn-outline-warning btn-sm flex-fill" @click="$emit('edit', product)">
          <i class="bi bi-pencil me-1"></i>Editar
        </button>
        <button class="btn btn-outline-danger btn-sm flex-fill" @click="$emit('delete', product)">
          <i class="bi bi-trash me-1"></i>Borrar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  product: {
    type: Object,
    required: true
  },
  showActions: {
    type: Boolean,
    default: false
  }
})

defineEmits(['edit', 'delete', 'details'])

// El campo "imagen" en la MockAPI solo guarda el nombre del archivo
// (ej: "kia-sportage.jpg"), así que armamos la ruta hacia /public/images.
const imageSrc = computed(() => {
  if (!props.product.imagen) {
    return 'https://via.placeholder.com/300x200?text=KIA'
  }
  return `/${props.product.imagen}`
})

function formatPrice(price) {
  return Number(price).toLocaleString('es-CO')
}

function handleImageError(e) {
  e.target.src = 'https://via.placeholder.com/300x200?text=KIA'
}
</script>

<style scoped>
.product-card {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  border-radius: 12px;
  overflow: hidden;
}

.product-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.15) !important;
}

.product-img {
  height: 200px;
  object-fit: cover;
}
</style>