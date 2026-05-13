<!--
  ProductView.vue
  Gestión completa de productos con CRUD simulado usando LocalStorage.
  Incluye: tabla estilizada, modal de creación/edición, confirmación de eliminación y modal de detalles.
-->
<template>
  <div class="container-fluid px-4 py-4">
    <!-- Encabezado -->
    <div class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
      <div>
        <h3 class="fw-bold mb-1">
          <i class="bi bi-car-front-fill me-2 text-danger"></i>Gestión de Productos
        </h3>
        <p class="text-muted mb-0 small">CRUD simulado con LocalStorage · {{ products.length }} vehículos</p>
      </div>
      <div class="d-flex gap-2">
        <button class="btn btn-outline-secondary btn-sm" @click="resetData" title="Restaurar datos originales">
          <i class="bi bi-arrow-counterclockwise me-1"></i>Restaurar
        </button>
        <button class="btn btn-danger" @click="openCreate">
          <i class="bi bi-plus-circle me-2"></i>Nuevo Vehículo
        </button>
      </div>
    </div>

    <!-- Buscador y filtros -->
    <div class="card border-0 shadow-sm mb-4">
      <div class="card-body">
        <div class="row g-3 align-items-center">
          <div class="col-md-5">
            <div class="input-group">
              <span class="input-group-text"><i class="bi bi-search"></i></span>
              <input
                v-model="search"
                type="text"
                class="form-control"
                placeholder="Buscar vehículo por nombre o descripción..."
              />
              <button v-if="search" class="btn btn-outline-secondary" @click="search = ''">
                <i class="bi bi-x"></i>
              </button>
            </div>
          </div>
          <div class="col-md-3">
            <select v-model="filterCategory" class="form-select">
              <option value="">Todas las categorías</option>
              <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
            </select>
          </div>
          <div class="col-md-2">
            <select v-model="filterOffer" class="form-select">
              <option value="">Todos</option>
              <option value="true">En oferta</option>
              <option value="false">Sin oferta</option>
            </select>
          </div>
          <div class="col-md-2 text-md-end">
            <span class="badge bg-secondary">{{ filteredProducts.length }} resultado(s)</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Tabla de productos -->
    <div class="card border-0 shadow-sm">
      <div class="card-body p-0">
        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead class="table-dark">
              <tr>
                <th class="ps-4">#</th>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Stock</th>
                <th>Oferta</th>
                <th class="text-center pe-4">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="filteredProducts.length === 0">
                <td colspan="8" class="text-center py-5 text-muted">
                  <i class="bi bi-search display-6 d-block mb-2"></i>
                  No se encontraron vehículos
                </td>
              </tr>
              <tr v-for="product in filteredProducts" :key="product.id">
                <td class="ps-4 text-muted small">{{ product.id }}</td>
                <td>
                  <img :src="product.image" :alt="product.name"
                       class="rounded" style="width:64px; height:44px; object-fit:cover;"
                       @error="e => e.target.src='https://via.placeholder.com/64x44?text=KIA'" />
                </td>
                <td class="fw-semibold">{{ product.name }}</td>
                <td><span class="badge bg-secondary">{{ product.category }}</span></td>
                <td class="fw-bold text-danger">${{ formatPrice(product.price) }}</td>
                <td>
                  <span :class="product.stock > 5 ? 'text-success' : 'text-warning fw-bold'">
                    {{ product.stock }}
                  </span>
                </td>
                <td>
                  <span :class="product.offer ? 'badge bg-success' : 'badge bg-light text-dark'">
                    {{ product.offer ? 'Sí' : 'No' }}
                  </span>
                </td>
                <td class="text-center pe-4">
                  <div class="btn-group btn-group-sm">
                    <button class="btn btn-outline-primary" @click="openDetails(product)" title="Ver detalles">
                      <i class="bi bi-eye"></i>
                    </button>
                    <button class="btn btn-outline-warning" @click="openEdit(product)" title="Editar">
                      <i class="bi bi-pencil"></i>
                    </button>
                    <button class="btn btn-outline-danger" @click="confirmDelete(product)" title="Eliminar">
                      <i class="bi bi-trash"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- ==================== MODAL CREAR / EDITAR ==================== -->
    <div v-if="showFormModal" class="modal-backdrop-custom" @click.self="showFormModal = false">
      <div class="modal-dialog-custom card shadow-lg p-4" style="max-width: 560px; width: 95%;">
        <div class="d-flex justify-content-between align-items-center mb-3">
          <h5 class="fw-bold mb-0">
            <i :class="['bi me-2', editMode ? 'bi-pencil-square text-warning' : 'bi-plus-circle text-danger']"></i>
            {{ editMode ? 'Editar Vehículo' : 'Nuevo Vehículo' }}
          </h5>
          <button class="btn-close" @click="showFormModal = false"></button>
        </div>

        <form @submit.prevent="saveProduct" novalidate>
          <div class="row g-3">
            <div class="col-12">
              <label class="form-label fw-semibold">Nombre *</label>
              <input v-model="form.name" type="text" class="form-control"
                     :class="{ 'is-invalid': formErrors.name }" placeholder="Ej: KIA Sportage" required />
              <div class="invalid-feedback">{{ formErrors.name }}</div>
            </div>
            <div class="col-md-6">
              <label class="form-label fw-semibold">Precio (COP) *</label>
              <input v-model.number="form.price" type="number" class="form-control"
                     :class="{ 'is-invalid': formErrors.price }" min="0" placeholder="120000000" required />
              <div class="invalid-feedback">{{ formErrors.price }}</div>
            </div>
            <div class="col-md-6">
              <label class="form-label fw-semibold">Stock *</label>
              <input v-model.number="form.stock" type="number" class="form-control"
                     :class="{ 'is-invalid': formErrors.stock }" min="0" placeholder="5" required />
              <div class="invalid-feedback">{{ formErrors.stock }}</div>
            </div>
            <div class="col-md-6">
              <label class="form-label fw-semibold">Categoría *</label>
              <select v-model="form.category" class="form-select" :class="{ 'is-invalid': formErrors.category }">
                <option value="">Seleccionar...</option>
                <option v-for="c in allCategories" :key="c" :value="c">{{ c }}</option>
              </select>
              <div class="invalid-feedback">{{ formErrors.category }}</div>
            </div>
            <div class="col-md-6">
              <label class="form-label fw-semibold">URL Imagen</label>
              <input v-model="form.image" type="text" class="form-control" placeholder="/kia-sportage.jpg" />
            </div>
            <div class="col-12">
              <label class="form-label fw-semibold">Descripción *</label>
              <textarea v-model="form.description" class="form-control"
                        :class="{ 'is-invalid': formErrors.description }"
                        rows="2" placeholder="Descripción del vehículo..."></textarea>
              <div class="invalid-feedback">{{ formErrors.description }}</div>
            </div>
            <div class="col-12">
              <div class="form-check form-switch">
                <input v-model="form.offer" class="form-check-input" type="checkbox" id="offerSwitch" />
                <label class="form-check-label fw-semibold" for="offerSwitch">
                  <i class="bi bi-tag-fill text-success me-1"></i>Marcar como oferta
                </label>
              </div>
            </div>
          </div>

          <div class="d-flex gap-2 mt-4">
            <button type="button" class="btn btn-outline-secondary flex-fill" @click="showFormModal = false">
              Cancelar
            </button>
            <button type="submit" class="btn btn-danger flex-fill fw-bold">
              <i :class="['bi me-2', editMode ? 'bi-floppy2' : 'bi-plus-circle']"></i>
              {{ editMode ? 'Guardar cambios' : 'Crear vehículo' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- ==================== MODAL DETALLES ==================== -->
    <div v-if="showDetailsModal" class="modal-backdrop-custom" @click.self="showDetailsModal = false">
      <div class="modal-dialog-custom card shadow-lg overflow-hidden" style="max-width: 480px; width: 95%;">
        <img :src="selectedProduct?.image" :alt="selectedProduct?.name"
             class="w-100" style="height: 220px; object-fit:cover;"
             @error="e => e.target.src='https://via.placeholder.com/480x220?text=KIA'" />
        <div class="p-4">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <h4 class="fw-bold">{{ selectedProduct?.name }}</h4>
            <button class="btn-close" @click="showDetailsModal = false"></button>
          </div>
          <span class="badge bg-secondary mb-3">{{ selectedProduct?.category }}</span>
          <span v-if="selectedProduct?.offer" class="badge bg-success ms-2 mb-3">En Oferta</span>
          <p class="text-muted">{{ selectedProduct?.description }}</p>
          <div class="row g-2 mt-2">
            <div class="col-6">
              <div class="bg-light rounded p-2 text-center">
                <div class="fw-bold text-danger fs-5">${{ formatPrice(selectedProduct?.price) }}</div>
                <small class="text-muted">Precio</small>
              </div>
            </div>
            <div class="col-6">
              <div class="bg-light rounded p-2 text-center">
                <div :class="selectedProduct?.stock > 5 ? 'fw-bold text-success fs-5' : 'fw-bold text-warning fs-5'">
                  {{ selectedProduct?.stock }}
                </div>
                <small class="text-muted">En stock</small>
              </div>
            </div>
          </div>
          <button class="btn btn-outline-warning w-100 mt-3" @click="() => { showDetailsModal = false; openEdit(selectedProduct) }">
            <i class="bi bi-pencil me-2"></i>Editar este vehículo
          </button>
        </div>
      </div>
    </div>

    <!-- ==================== MODAL CONFIRMACIÓN ELIMINAR ==================== -->
    <div v-if="showDeleteModal" class="modal-backdrop-custom" @click.self="showDeleteModal = false">
      <div class="modal-dialog-custom card shadow-lg p-4 text-center" style="max-width: 400px; width: 95%;">
        <i class="bi bi-exclamation-triangle-fill text-danger display-4 mb-3"></i>
        <h5 class="fw-bold">¿Eliminar vehículo?</h5>
        <p class="text-muted mb-4">
          Se eliminará <strong>{{ productToDelete?.name }}</strong> del inventario.
          Esta acción se puede revertir con el botón "Restaurar".
        </p>
        <div class="d-flex gap-2">
          <button class="btn btn-outline-secondary flex-fill" @click="showDeleteModal = false">Cancelar</button>
          <button class="btn btn-danger flex-fill fw-bold" @click="executeDelete">
            <i class="bi bi-trash me-2"></i>Eliminar
          </button>
        </div>
      </div>
    </div>

    <!-- Toast de notificación -->
    <div v-if="toast.show" class="toast-notification" :class="toast.type">
      <i :class="['bi me-2', toast.type === 'success' ? 'bi-check-circle-fill' : 'bi-x-circle-fill']"></i>
      {{ toast.message }}
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import {
  getProducts, createProduct, updateProduct,
  deleteProduct, resetProducts
} from '@/services/productService'

// Estado
const products = ref(getProducts())
const search = ref('')
const filterCategory = ref('')
const filterOffer = ref('')

// Modales
const showFormModal = ref(false)
const showDetailsModal = ref(false)
const showDeleteModal = ref(false)

// Formulario
const editMode = ref(false)
const editId = ref(null)
const selectedProduct = ref(null)
const productToDelete = ref(null)

const form = reactive({
  name: '', price: 0, stock: 0,
  category: '', description: '', image: '', offer: false
})
const formErrors = reactive({
  name: '', price: '', stock: '', category: '', description: ''
})

// Toast
const toast = reactive({ show: false, message: '', type: 'success' })

// Computed
const allCategories = ['SUV', 'Sedán', 'Compacto', 'Eléctrico', 'Híbrido', 'Deportivo', 'Minivan']

const categories = computed(() => {
  return [...new Set(products.value.map(p => p.category))].sort()
})

const filteredProducts = computed(() => {
  return products.value.filter(p => {
    const matchSearch = !search.value ||
      p.name.toLowerCase().includes(search.value.toLowerCase()) ||
      p.description.toLowerCase().includes(search.value.toLowerCase())
    const matchCat = !filterCategory.value || p.category === filterCategory.value
    const matchOffer = filterOffer.value === '' ||
      p.offer.toString() === filterOffer.value
    return matchSearch && matchCat && matchOffer
  })
})

// Métodos
function formatPrice(price) {
  return Number(price).toLocaleString('es-CO')
}

function openCreate() {
  editMode.value = false
  editId.value = null
  Object.assign(form, { name:'', price:0, stock:0, category:'', description:'', image:'', offer:false })
  clearErrors()
  showFormModal.value = true
}

function openEdit(product) {
  editMode.value = true
  editId.value = product.id
  Object.assign(form, { ...product })
  clearErrors()
  showFormModal.value = true
}

function openDetails(product) {
  selectedProduct.value = product
  showDetailsModal.value = true
}

function confirmDelete(product) {
  productToDelete.value = product
  showDeleteModal.value = true
}

function clearErrors() {
  Object.keys(formErrors).forEach(k => formErrors[k] = '')
}

function validateForm() {
  clearErrors()
  let valid = true
  if (!form.name.trim()) { formErrors.name = 'El nombre es requerido.'; valid = false }
  if (!form.price || form.price <= 0) { formErrors.price = 'Ingresa un precio válido.'; valid = false }
  if (form.stock === '' || form.stock < 0) { formErrors.stock = 'Ingresa un stock válido.'; valid = false }
  if (!form.category) { formErrors.category = 'Selecciona una categoría.'; valid = false }
  if (!form.description.trim()) { formErrors.description = 'La descripción es requerida.'; valid = false }
  return valid
}

function saveProduct() {
  if (!validateForm()) return
  if (editMode.value) {
    updateProduct(editId.value, { ...form })
    showToast('Vehículo actualizado correctamente.', 'success')
  } else {
    createProduct({ ...form })
    showToast('Vehículo creado correctamente.', 'success')
  }
  products.value = getProducts()
  showFormModal.value = false
}

function executeDelete() {
  deleteProduct(productToDelete.value.id)
  products.value = getProducts()
  showDeleteModal.value = false
  showToast(`"${productToDelete.value.name}" eliminado.`, 'danger')
}

function resetData() {
  if (confirm('¿Restaurar todos los datos originales del JSON?')) {
    resetProducts()
    products.value = getProducts()
    showToast('Datos restaurados al estado original.', 'success')
  }
}

function showToast(message, type = 'success') {
  toast.message = message
  toast.type = type
  toast.show = true
  setTimeout(() => { toast.show = false }, 3200)
}
</script>

<style scoped>
.modal-backdrop-custom {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.55);
  z-index: 1060;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.modal-dialog-custom {
  border-radius: 14px;
  max-height: 90vh;
  overflow-y: auto;
}

.toast-notification {
  position: fixed;
  bottom: 1.5rem;
  right: 1.5rem;
  padding: 0.85rem 1.5rem;
  border-radius: 8px;
  color: white;
  font-weight: 600;
  z-index: 2000;
  animation: slideUp 0.3s ease;
  box-shadow: 0 4px 15px rgba(0,0,0,0.25);
}

.toast-notification.success { background: #198754; }
.toast-notification.danger  { background: #dc3545; }

@keyframes slideUp {
  from { transform: translateY(20px); opacity: 0; }
  to   { transform: translateY(0);    opacity: 1; }
}
</style>
