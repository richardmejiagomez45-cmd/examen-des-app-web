<!--
    UsersView.vue
    Gestión completa de usuarios con CRUD consumiendo MockAPI
    Incluye: tabla, modales de crear/editar, confirmación de eliminación y alertas
  -->
  <template>
    <div class="container-fluid px-4 py-4">
  
      <!-- Encabezado -->
      <div class="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-3">
        <div>
          <h3 class="fw-bold mb-1">
            <i class="bi bi-people-fill me-2 text-primary"></i>Gestión de Usuarios
          </h3>
          <p class="text-muted mb-0 small">CRUD con MockAPI · {{ users.length }} usuarios</p>
        </div>
        <button class="btn btn-primary px-4" @click="openCreate" :disabled="loading">
          <i class="bi bi-plus-circle me-2"></i>Nuevo Usuario
        </button>
      </div>
  
      <!-- Alerta de operación (Bootstrap real) -->
      <div v-if="alert.show"
           :class="`alert alert-${alert.type} alert-dismissible fade show d-flex align-items-center gap-2`"
           role="alert">
        <i :class="['bi', alert.type === 'success' ? 'bi-check-circle-fill' : 'bi-x-circle-fill']"></i>
        <span>{{ alert.message }}</span>
        <button type="button" class="btn-close ms-auto" @click="alert.show = false"></button>
      </div>
  
      <!-- Buscador -->
      <div class="card border-0 shadow-sm mb-4">
        <div class="card-body py-3">
          <div class="input-group">
            <span class="input-group-text bg-white border-end-0">
              <i class="bi bi-search text-muted"></i>
            </span>
            <input
              v-model="search"
              type="text"
              class="form-control border-start-0 ps-0"
              placeholder="Buscar por nombre, email o usuario..."
            />
            <button v-if="search" class="btn btn-outline-secondary" @click="search = ''">
              <i class="bi bi-x"></i>
            </button>
          </div>
        </div>
      </div>
  
      <!-- Indicador de carga -->
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Cargando...</span>
        </div>
        <p class="text-muted mt-2">Cargando usuarios...</p>
      </div>
  
      <!-- Tabla de usuarios -->
      <div v-else class="card border-0 shadow-sm">
        <div class="card-body p-0">
          <div class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead class="table-dark">
                <tr>
                  <th class="ps-4" style="width: 50px;">#</th>
                  <th style="min-width: 140px;">Nombre</th>
                  <th style="min-width: 200px;">Email</th>
                  <th style="min-width: 120px;">Usuario</th>
                  <th style="min-width: 110px;">Rol</th>
                  <th style="min-width: 140px; white-space: nowrap;">Teléfono</th>
                  <th class="text-center pe-4" style="width: 110px;">Acciones</th>
                </tr>
              </thead>
              <tbody>
                <tr v-if="filteredUsers.length === 0">
                  <td colspan="7" class="text-center py-5 text-muted">
                    <i class="bi bi-search display-6 d-block mb-2"></i>
                    No se encontraron usuarios
                  </td>
                </tr>
                <tr v-for="user in filteredUsers" :key="user.id">
                  <td class="ps-4 text-muted small">{{ user.id }}</td>
  
                  <!-- Nombre -->
                  <td class="fw-semibold">{{ user.nombre }}</td>
  
                  <!-- Email: truncado con tooltip si es largo -->
                  <td>
                    <span
                      class="email-cell d-inline-block text-truncate"
                      style="max-width: 200px;"
                      :title="user.email"
                    >
                      {{ user.email }}
                    </span>
                  </td>
  
                  <!-- Username -->
                  <td><code class="text-primary">{{ user.username }}</code></td>
  
                  <!-- Rol: badge limpio -->
                  <td>
                    <span :class="getRolBadgeClass(user.rol)">
                      <i :class="getRolIcon(user.rol)" class="me-1"></i>
                      {{ formatRol(user.rol) }}
                    </span>
                  </td>
  
                  <!-- Teléfono sin saltos -->
                  <td style="white-space: nowrap;">
                    <i class="bi bi-telephone text-muted me-1 small"></i>
                    {{ user.telefono || '—' }}
                  </td>
  
                  <!-- Acciones -->
                  <td class="text-center pe-4">
                    <div class="btn-group btn-group-sm">
                      <button
                        class="btn btn-outline-warning"
                        @click="openEdit(user)"
                        title="Editar usuario"
                      >
                        <i class="bi bi-pencil-fill"></i>
                      </button>
                      <button
                        class="btn btn-outline-danger"
                        @click="confirmDelete(user)"
                        title="Eliminar usuario"
                      >
                        <i class="bi bi-trash-fill"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
  
          <!-- Footer de la tabla -->
          <div class="card-footer bg-light border-top-0 text-muted small px-4 py-2">
            Mostrando {{ filteredUsers.length }} de {{ users.length }} usuarios
          </div>
        </div>
      </div>
  
      <!-- ==================== MODAL CREAR / EDITAR ==================== -->
      <div v-if="showFormModal" class="modal-backdrop-custom" @click.self="closeModal">
        <div class="modal-dialog-custom card shadow-lg p-4" style="max-width: 560px; width: 95%;">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <h5 class="fw-bold mb-0">
              <i :class="['bi me-2', editMode ? 'bi-pencil-square text-warning' : 'bi-plus-circle text-primary']"></i>
              {{ editMode ? 'Editar Usuario' : 'Nuevo Usuario' }}
            </h5>
            <button class="btn-close" @click="closeModal"></button>
          </div>
  
          <form @submit.prevent="saveUser" novalidate>
            <div class="row g-3">
              <div class="col-12">
                <label class="form-label fw-semibold">Nombre completo *</label>
                <input v-model="form.nombre" type="text" class="form-control"
                       :class="{ 'is-invalid': formErrors.nombre }"
                       placeholder="Ej: Juan Pérez" />
                <div class="invalid-feedback">{{ formErrors.nombre }}</div>
              </div>
              <div class="col-md-6">
                <label class="form-label fw-semibold">Email *</label>
                <input v-model="form.email" type="email" class="form-control"
                       :class="{ 'is-invalid': formErrors.email }"
                       placeholder="usuario@kia.com" />
                <div class="invalid-feedback">{{ formErrors.email }}</div>
              </div>
              <div class="col-md-6">
                <label class="form-label fw-semibold">Usuario *</label>
                <input v-model="form.username" type="text" class="form-control"
                       :class="{ 'is-invalid': formErrors.username }"
                       placeholder="juanperez" />
                <div class="invalid-feedback">{{ formErrors.username }}</div>
              </div>
              <div class="col-md-6">
                <label class="form-label fw-semibold">Contraseña *</label>
                <div class="input-group">
                  <input v-model="form.password"
                         :type="showPassword ? 'text' : 'password'"
                         class="form-control"
                         :class="{ 'is-invalid': formErrors.password }"
                         placeholder="••••••" />
                  <button type="button" class="btn btn-outline-secondary"
                          @click="showPassword = !showPassword">
                    <i :class="showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
                  </button>
                  <div class="invalid-feedback">{{ formErrors.password }}</div>
                </div>
                <small class="text-muted"><i class="bi bi-info-circle me-1"></i>Mín. 4 caracteres</small>
              </div>
              <div class="col-md-6">
                <label class="form-label fw-semibold">Rol *</label>
                <select v-model="form.rol" class="form-select"
                        :class="{ 'is-invalid': formErrors.rol }">
                  <option value="">Seleccionar...</option>
                  <option value="administrador">Administrador</option>
                  <option value="vendedor">Vendedor</option>
                  <option value="gerente">Gerente</option>
                  <option value="usuario">Usuario</option>
                </select>
                <div class="invalid-feedback">{{ formErrors.rol }}</div>
              </div>
              <div class="col-12">
                <label class="form-label fw-semibold">Teléfono</label>
                <div class="input-group">
                  <span class="input-group-text"><i class="bi bi-telephone"></i></span>
                  <input v-model="form.telefono" type="tel" class="form-control"
                         placeholder="+57 301 555 1234" />
                </div>
              </div>
            </div>
  
            <div class="d-flex gap-2 mt-4">
              <button type="button" class="btn btn-outline-secondary flex-fill" @click="closeModal">
                <i class="bi bi-x-circle me-1"></i>Cancelar
              </button>
              <button type="submit" class="btn btn-primary flex-fill fw-bold" :disabled="submitting">
                <span v-if="submitting" class="spinner-border spinner-border-sm me-2"></span>
                <i v-else :class="['bi me-2', editMode ? 'bi-floppy2' : 'bi-plus-circle']"></i>
                {{ editMode ? 'Guardar cambios' : 'Crear usuario' }}
              </button>
            </div>
          </form>
        </div>
      </div>
  
      <!-- ==================== MODAL CONFIRMACIÓN ELIMINAR ==================== -->
      <div v-if="showDeleteModal" class="modal-backdrop-custom" @click.self="showDeleteModal = false">
        <div class="modal-dialog-custom card shadow-lg p-4 text-center" style="max-width: 400px; width: 95%;">
          <div class="mb-3">
            <div class="bg-danger bg-opacity-10 rounded-circle d-inline-flex p-3 mb-2">
              <i class="bi bi-exclamation-triangle-fill text-danger fs-2"></i>
            </div>
          </div>
          <h5 class="fw-bold">¿Eliminar usuario?</h5>
          <p class="text-muted mb-1">Se eliminará permanentemente a:</p>
          <p class="fw-semibold text-dark mb-4">{{ userToDelete?.nombre }}</p>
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
  import { getUsers, createUser, updateUser, deleteUser } from '@/services/userService'
  
  // ── Estado principal ──────────────────────────────────────────
  const users     = ref([])
  const search    = ref('')
  const loading   = ref(true)
  const submitting = ref(false)
  const showPassword = ref(false)
  
  // ── Modales ───────────────────────────────────────────────────
  const showFormModal   = ref(false)
  const showDeleteModal = ref(false)
  
  // ── Formulario ────────────────────────────────────────────────
  const editMode     = ref(false)
  const editId       = ref(null)
  const userToDelete = ref(null)
  
  const form = reactive({
    nombre: '', email: '', username: '',
    password: '', rol: '', telefono: ''
  })
  
  const formErrors = reactive({
    nombre: '', email: '', username: '', password: '', rol: ''
  })
  
  // ── Alerta Bootstrap ──────────────────────────────────────────
  const alert = reactive({ show: false, message: '', type: 'success' })
  
  // ── Computed ──────────────────────────────────────────────────
  const filteredUsers = computed(() => {
    const q = search.value.toLowerCase()
    return users.value.filter(u =>
      u.nombre?.toLowerCase().includes(q) ||
      u.email?.toLowerCase().includes(q) ||
      u.username?.toLowerCase().includes(q)
    )
  })
  
  // ── Helpers de UI ─────────────────────────────────────────────
  function getRolBadgeClass(rol) {
    const base = 'badge rounded-pill px-3 py-1'
    if (rol === 'administrador') return `${base} bg-danger`
    if (rol === 'gerente')       return `${base} bg-warning text-dark`
    if (rol === 'vendedor')      return `${base} bg-info text-dark`
    return `${base} bg-secondary`
  }
  
  function getRolIcon(rol) {
    if (rol === 'administrador') return 'bi bi-shield-fill-check'
    if (rol === 'gerente')       return 'bi bi-star-fill'
    if (rol === 'vendedor')      return 'bi bi-bag-fill'
    return 'bi bi-person-fill'
  }
  
  function formatRol(rol) {
    if (!rol) return '—'
    return rol.charAt(0).toUpperCase() + rol.slice(1)
  }
  
  // ── Carga de datos ────────────────────────────────────────────
  async function loadUsers() {
    loading.value = true
    try {
      users.value = await getUsers()
    } catch (error) {
      showAlert('Error al cargar usuarios.', 'danger')
      console.error(error)
    } finally {
      loading.value = false
    }
  }
  
  // ── Abrir modales ─────────────────────────────────────────────
  function openCreate() {
    editMode.value = false
    editId.value = null
    Object.assign(form, { nombre: '', email: '', username: '', password: '', rol: '', telefono: '' })
    clearErrors()
    showFormModal.value = true
  }
  
  function openEdit(user) {
    editMode.value = true
    editId.value = user.id
    Object.assign(form, { ...user })
    clearErrors()
    showFormModal.value = true
  }
  
  function confirmDelete(user) {
    userToDelete.value = user
    showDeleteModal.value = true
  }
  
  function closeModal() {
    showFormModal.value = false
  }
  
  // ── Validación ────────────────────────────────────────────────
  function clearErrors() {
    Object.keys(formErrors).forEach(k => formErrors[k] = '')
  }
  
  function validateForm() {
    clearErrors()
    let valid = true
  
    if (!form.nombre.trim()) {
      formErrors.nombre = 'El nombre es requerido.'
      valid = false
    }
    if (!form.email.trim()) {
      formErrors.email = 'El email es requerido.'
      valid = false
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      formErrors.email = 'Email inválido.'
      valid = false
    }
    if (!form.username.trim()) {
      formErrors.username = 'El usuario es requerido.'
      valid = false
    }
    if (!form.password || form.password.length < 4) {
      formErrors.password = 'Contraseña debe tener al menos 4 caracteres.'
      valid = false
    }
    if (!form.rol) {
      formErrors.rol = 'Selecciona un rol.'
      valid = false
    }
  
    return valid
  }
  
  // ── Guardar / Eliminar ────────────────────────────────────────
  async function saveUser() {
    if (!validateForm()) return
  
    submitting.value = true
    try {
      if (editMode.value) {
        await updateUser(editId.value, { ...form })
        showAlert('Usuario actualizado correctamente.', 'success')
      } else {
        await createUser({ ...form })
        showAlert('Usuario creado correctamente.', 'success')
      }
      await loadUsers()
      showFormModal.value = false
    } catch (error) {
      showAlert('Error al guardar el usuario.', 'danger')
      console.error(error)
    } finally {
      submitting.value = false
    }
  }
  
  async function executeDelete() {
    submitting.value = true
    try {
      await deleteUser(userToDelete.value.id)
      await loadUsers()
      showDeleteModal.value = false
      showAlert(`"${userToDelete.value.nombre}" eliminado correctamente.`, 'success')
    } catch (error) {
      showAlert('Error al eliminar el usuario.', 'danger')
      console.error(error)
    } finally {
      submitting.value = false
    }
  }
  
  // ── Alerta Bootstrap ──────────────────────────────────────────
  function showAlert(message, type = 'success') {
    alert.message = message
    alert.type = type
    alert.show = true
    setTimeout(() => { alert.show = false }, 4000)
  }
  
  // ── Lifecycle ─────────────────────────────────────────────────
  onMounted(() => {
    loadUsers()
  })
  </script>
  
  <style scoped>
  /* Backdrop de modales */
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
  
  /* Email truncado con cursor de ayuda */
  .email-cell {
    cursor: default;
    vertical-align: middle;
  }
  
  /* Filas de la tabla */
  .table tbody tr:hover {
    background-color: rgba(0, 120, 215, 0.04);
  }
  
  /* Footer de tabla */
  .card-footer {
    border-radius: 0 0 12px 12px;
    font-size: 0.8rem;
  }
  </style>