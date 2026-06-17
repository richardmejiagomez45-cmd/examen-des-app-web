<!--
  ProductsView.vue
  Gestión completa de productos con CRUD consumiendo MockAPI.
  Campos MockAPI: nombre, descripcion, categoria, precio, stock, oferta, imagen
-->
<template>
  <div class="container-fluid px-4 py-4">

    <!-- Encabezado -->
    <div class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
      <div>
        <h3 class="fw-bold mb-1">
          <i class="bi bi-car-front-fill me-2 text-danger"></i>Gestión de Vehículos
        </h3>
        <p class="text-muted mb-0 small">CRUD con MockAPI · {{ products.length }} vehículos</p>
      </div>
      <button class="btn btn-danger px-4" @click="openCreate" :disabled="loading">
        <i class="bi bi-plus-circle me-2"></i>Nuevo Vehículo
      </button>
    </div>

    <!-- Alerta Bootstrap -->
    <div v-if="alert.show"
         :class="`alert alert-${alert.type} alert-dismissible fade show d-flex align-items-center gap-2`"
         role="alert">
      <i :class="['bi', alert.type === 'success' ? 'bi-check-circle-fill' : 'bi-x-circle-fill']"></i>
      <span>{{ alert.message }}</span>
      <button type="button" class="btn-close ms-auto" @click="alert.show = false"></button>
    </div>

    <!-- Buscador y filtros -->
    <div class="card border-0 shadow-sm mb-4">
      <div class="card-body py-3">
        <div class="row g-3 align-items-center">
          <div class="col-md-5">
            <div class="input-group">
              <span class="input-group-text bg-white border-end-0">
                <i class="bi bi-search text-muted"></i>
              </span>
              <input v-model="search" type="text" class="form-control border-start-0 ps-0"
                     placeholder="Buscar por nombre o descripción..." />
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
            <span class="badge bg-secondary fs-6">{{ filteredProducts.length }} resultado(s)</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Cargando -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border text-danger" role="status">
        <span class="visually-hidden">Cargando...</span>
      </div>
      <p class="text-muted mt-2">Cargando vehículos...</p>
    </div>

    <!-- Tabla de productos -->
    <div v-else class="card border-0 shadow-sm">
      <div class="card-body p-0">
        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead class="table-dark">
              <tr>
                <th class="ps-4" style="width:50px;">#</th>
                <th style="width:80px;">Imagen</th>
                <th style="min-width:160px;">Nombre</th>
                <th style="min-width:110px;">Categoría</th>
                <th style="min-width:130px;">Precio</th>
                <th style="width:80px;">Stock</th>
                <th style="width:90px;">Oferta</th>
                <th class="text-center pe-4" style="width:120px;">Acciones</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="filteredProducts.length === 0">
                <td colspan="8" class="text-center py-5 text-muted">
                  <i class="bi bi-car-front display-6 d-block mb-2"></i>
                  No se encontraron vehículos
                </td>
              </tr>
              <tr v-for="product in filteredProducts" :key="product.id">
                <td class="ps-4 text-muted small">{{ product.id }}</td>

                <!-- Imagen -->
                <td>
                  <img :src="product.imagen" :alt="product.nombre"
                       class="rounded" style="width:64px; height:44px; object-fit:cover;"
                       @error="e => e.target.src='https://placehold.co/64x44?text=KIA'" />
                </td>

                <!-- Nombre -->
                <td class="fw-semibold">{{ product.nombre }}</td>

                <!-- Categoría -->
                <td>
                  <span class="badge bg-secondary rounded-pill px-3">{{ product.categoria }}</span>
                </td>

                <!-- Precio -->
                <td class="fw-bold text-danger">
                  ${{ formatPrice(product.precio) }}
                </td>

                <!-- Stock -->
                <td>
                  <span :class="product.stock > 5 ? 'text-success fw-semibold' : 'text-warning fw-bold'">
                    <i class="bi bi-box-seam me-1 small"></i>{{ product.stock }}
                  </span>
                </td>

                <!-- Oferta -->
                <td>
                  <span :class="product.oferta ? 'badge bg-success' : 'badge bg-light text-dark border'">
                    <i :class="product.oferta ? 'bi bi-tag-fill me-1' : 'bi bi-tag me-1'"></i>
                    {{ product.oferta ? 'Sí' : 'No' }}
                  </span>
                </td>

                <!-- Acciones -->
                <td class="text-center pe-4">
                  <div class="btn-group btn-group-sm">
                    <button class="btn btn-outline-primary" @click="openDetails(product)" title="Ver detalles">
                      <i class="bi bi-eye-fill"></i>
                    </button>
                    <button class="btn btn-outline-warning" @click="openEdit(product)" title="Editar">
                      <i class="bi bi-pencil-fill"></i>
                    </button>
                    <button class="btn btn-outline-danger" @click="confirmDelete(product)" title="Eliminar">
                      <i class="bi bi-trash-fill"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Footer -->
        <div class="card-footer bg-light border-top-0 text-muted small px-4 py-2">
          Mostrando {{ filteredProducts.length }} de {{ products.length }} vehículos
        </div>
      </div>
    </div>

    <!-- ==================== MODAL CREAR / EDITAR ==================== -->
    <div v-if="showFormModal" class="modal-backdrop-custom" @click.self="showFormModal = false">
      <div class="modal-dialog-custom card shadow-lg p-4" style="max-width: 580px; width: 95%;">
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
              <input v-model="form.nombre" type="text" class="form-control"
                     :class="{ 'is-invalid': formErrors.nombre }"
                     placeholder="Ej: KIA Sportage 2024" />
              <div class="invalid-feedback">{{ formErrors.nombre }}</div>
            </div>

            <div class="col-md-6">
              <label class="form-label fw-semibold">Precio (COP) *</label>
              <div class="input-group">
                <span class="input-group-text">$</span>
                <input v-model.number="form.precio" type="number" class="form-control"
                       :class="{ 'is-invalid': formErrors.precio }"
                       min="0" placeholder="120000000" />
                <div class="invalid-feedback">{{ formErrors.precio }}</div>
              </div>
            </div>

            <div class="col-md-6">
              <label class="form-label fw-semibold">Stock *</label>
              <div class="input-group">
                <span class="input-group-text"><i class="bi bi-box-seam"></i></span>
                <input v-model.number="form.stock" type="number" class="form-control"
                       :class="{ 'is-invalid': formErrors.stock }"
                       min="0" placeholder="5" />
                <div class="invalid-feedback">{{ formErrors.stock }}</div>
              </div>
            </div>

            <div class="col-md-6">
              <label class="form-label fw-semibold">Categoría *</label>
              <select v-model="form.categoria" class="form-select"
                      :class="{ 'is-invalid': formErrors.categoria }">
                <option value="">Seleccionar...</option>
                <option v-for="c in allCategories" :key="c" :value="c">{{ c }}</option>
              </select>
              <div class="invalid-feedback">{{ formErrors.categoria }}</div>
            </div>

            <div class="col-md-6">
              <label class="form-label fw-semibold">URL Imagen</label>
              <div class="input-group">
                <span class="input-group-text"><i class="bi bi-image"></i></span>
                <input v-model="form.imagen" type="text" class="form-control"
                       placeholder="https://..." />
              </div>
            </div>

            <div class="col-12">
              <label class="form-label fw-semibold">Descripción *</label>
              <textarea v-model="form.descripcion" class="form-control"
                        :class="{ 'is-invalid': formErrors.descripcion }"
                        rows="2" placeholder="Descripción del vehículo..."></textarea>
              <div class="invalid-feedback">{{ formErrors.descripcion }}</div>
            </div>

            <div class="col-12">
              <div class="form-check form-switch">
                <input v-model="form.oferta" class="form-check-input" type="checkbox" id="ofertaSwitch" />
                <label class="form-check-label fw-semibold" for="ofertaSwitch">
                  <i class="bi bi-tag-fill text-success me-1"></i>Marcar como oferta
                </label>
              </div>
            </div>

          </div>

          <div class="d-flex gap-2 mt-4">
            <button type="button" class="btn btn-outline-secondary flex-fill" @click="showFormModal = false">
              <i class="bi bi-x-circle me-1"></i>Cancelar
            </button>
            <button type="submit" class="btn btn-danger flex-fill fw-bold" :disabled="submitting">
              <span v-if="submitting" class="spinner-border spinner-border-sm me-2"></span>
              <i v-else :class="['bi me-2', editMode ? 'bi-floppy2' : 'bi-plus-circle']"></i>
              {{ editMode ? 'Guardar cambios' : 'Crear vehículo' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- ==================== MODAL DETALLES ==================== -->
    <div v-if="showDetailsModal" class="modal-backdrop-custom" @click.self="showDetailsModal = false">
      <div class="modal-dialog-custom card shadow-lg overflow-hidden" style="max-width: 480px; width: 95%;">
        <img :src="selectedProduct?.imagen" :alt="selectedProduct?.nombre"
             class="w-100" style="height:200px; object-fit:cover;"
             @error="e => e.target.src='https://placehold.co/480x200?text=KIA'" />
        <div class="p-4">
          <div class="d-flex justify-content-between align-items-start mb-2">
            <h4 class="fw-bold">{{ selectedProduct?.nombre }}</h4>
            <button class="btn-close" @click="showDetailsModal = false"></button>
          </div>
          <div class="mb-3">
            <span class="badge bg-secondary me-2">{{ selectedProduct?.categoria }}</span>
            <span v-if="selectedProduct?.oferta" class="badge bg-success">
              <i class="bi bi-tag-fill me-1"></i>En Oferta
            </span>
          </div>
          <p class="text-muted">{{ selectedProduct?.descripcion }}</p>
          <div class="row g-2 mt-2">
            <div class="col-6">
              <div class="bg-light rounded p-2 text-center">
                <div class="fw-bold text-danger fs-5">${{ formatPrice(selectedProduct?.precio) }}</div>
                <small class="text-muted">Precio COP</small>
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
          <button class="btn btn-outline-warning w-100 mt-3"
                  @click="() => { showDetailsModal = false; openEdit(selectedProduct) }">
            <i class="bi bi-pencil-fill me-2"></i>Editar este vehículo
          </button>
        </div>
      </div>
    </div>

    <!-- ==================== MODAL CONFIRMAR ELIMINAR ==================== -->
    <div v-if="showDeleteModal" class="modal-backdrop-custom" @click.self="showDeleteModal = false">
      <div class="modal-dialog-custom card shadow-lg p-4 text-center" style="max-width: 400px; width: 95%;">
        <div class="mb-3">
          <div class="bg-danger bg-opacity-10 rounded-circle d-inline-flex p-3 mb-2">
            <i class="bi bi-exclamation-triangle-fill text-danger fs-2"></i>
          </div>
        </div>
        <h5 class="fw-bold">¿Eliminar vehículo?</h5>
        <p class="text-muted mb-1">Se eliminará permanentemente:</p>
        <p class="fw-semibold text-dark mb-4">{{ productToDelete?.nombre }}</p>
        <div class="alert alert-warning py-2 text-start small mb-4">
          <i class="bi bi-info-circle me-1"></i>Esta acción no se puede deshacer.
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-outline-secondary flex-fill" @click="showDeleteModal = false">
            <i class="bi bi-x-circle me-1"></i>Cancelar
          </button>
          <button class="btn btn-danger flex-fill fw-bold" @click="executeDelete" :disabled="submitting">
            <span v-if="submitting" class="spinner-border spinner-border-sm me-2"></span>
            <i v-else class="bi bi-trash-fill me-2"></i>
            Eliminar
          </button>
        </div>
      </div>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, reactive, onMounted } from 'vue'
import { getProducts, createProduct, updateProduct, deleteProduct } from '@/services/productService'

// ── Estado ────────────────────────────────────────────────────
const products   = ref([])
const search     = ref('')
const filterCategory = ref('')
const filterOffer    = ref('')
const loading    = ref(true)
const submitting = ref(false)

// ── Modales ───────────────────────────────────────────────────
const showFormModal    = ref(false)
const showDetailsModal = ref(false)
const showDeleteModal  = ref(false)

// ── Formulario ────────────────────────────────────────────────
const editMode       = ref(false)
const editId         = ref(null)
const selectedProduct  = ref(null)
const productToDelete  = ref(null)

const form = reactive({
  nombre: '', descripcion: '', categoria: '',
  precio: 0, stock: 0, oferta: false, imagen: ''
})

const formErrors = reactive({
  nombre: '', descripcion: '', categoria: '', precio: '', stock: ''
})

// ── Alerta Bootstrap ──────────────────────────────────────────
const alert = reactive({ show: false, message: '', type: 'success' })

// ── Computed ──────────────────────────────────────────────────
const allCategories = ['SUV', 'Sedán', 'Compacto', 'Eléctrico', 'Híbrido', 'Deportivo', 'Minivan']

const categories = computed(() => {
  return [...new Set(products.value.map(p => p.categoria).filter(Boolean))].sort()
})

const filteredProducts = computed(() => {
  return products.value.filter(p => {
    const q = search.value.toLowerCase()
    const matchSearch = !q ||
      p.nombre?.toLowerCase().includes(q) ||
      p.descripcion?.toLowerCase().includes(q)
    const matchCat   = !filterCategory.value || p.categoria === filterCategory.value
    const matchOffer = filterOffer.value === '' || p.oferta?.toString() === filterOffer.value
    return matchSearch && matchCat && matchOffer
  })
})

// ── Helpers ───────────────────────────────────────────────────
function formatPrice(price) {
  return Number(price).toLocaleString('es-CO')
}

// ── Carga de datos ────────────────────────────────────────────
async function loadProducts() {
  loading.value = true
  try {
    products.value = await getProducts()
  } catch (error) {
    showAlert('Error al cargar vehículos.', 'danger')
    console.error(error)
  } finally {
    loading.value = false
  }
}

// ── Abrir modales ─────────────────────────────────────────────
function openCreate() {
  editMode.value = false
  editId.value = null
  Object.assign(form, { nombre:'', descripcion:'', categoria:'', precio:0, stock:0, oferta:false, imagen:'' })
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

// ── Validación ────────────────────────────────────────────────
function clearErrors() {
  Object.keys(formErrors).forEach(k => formErrors[k] = '')
}

function validateForm() {
  clearErrors()
  let valid = true
  if (!form.nombre.trim())       { formErrors.nombre      = 'El nombre es requerido.';       valid = false }
  if (!form.precio || form.precio <= 0) { formErrors.precio = 'Ingresa un precio válido.';   valid = false }
  if (form.stock < 0)            { formErrors.stock       = 'Ingresa un stock válido.';       valid = false }
  if (!form.categoria)           { formErrors.categoria   = 'Selecciona una categoría.';      valid = false }
  if (!form.descripcion.trim())  { formErrors.descripcion = 'La descripción es requerida.';   valid = false }
  return valid
}

// ── Guardar / Eliminar ────────────────────────────────────────
async function saveProduct() {
  if (!validateForm()) return
  submitting.value = true
  try {
    if (editMode.value) {
      await updateProduct(editId.value, { ...form })
      showAlert('Vehículo actualizado correctamente.', 'success')
    } else {
      await createProduct({ ...form })
      showAlert('Vehículo creado correctamente.', 'success')
    }
    await loadProducts()
    showFormModal.value = false
  } catch (error) {
    showAlert('Error al guardar el vehículo.', 'danger')
    console.error(error)
  } finally {
    submitting.value = false
  }
}

async function executeDelete() {
  submitting.value = true
  try {
    await deleteProduct(productToDelete.value.id)
    await loadProducts()
    showDeleteModal.value = false
    showAlert(`"${productToDelete.value.nombre}" eliminado correctamente.`, 'success')
  } catch (error) {
    showAlert('Error al eliminar el vehículo.', 'danger')
    console.error(error)
  } finally {
    submitting.value = false
  }
}

// ── Alerta ────────────────────────────────────────────────────
function showAlert(message, type = 'success') {
  alert.message = message
  alert.type = type
  alert.show = true
  setTimeout(() => { alert.show = false }, 4000)
}

// ── Lifecycle ─────────────────────────────────────────────────
onMounted(() => {
  loadProducts()
})
</script>

<style scoped>
.modal-backdrop-custom {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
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

.table tbody tr:hover {
  background-color: rgba(220, 53, 69, 0.04);
}

.card-footer {
  border-radius: 0 0 12px 12px;
  font-size: 0.8rem;
}
</style>