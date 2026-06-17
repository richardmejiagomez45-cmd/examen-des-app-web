/**
 * authService.js
 * Servicio de autenticación contra MockAPI.
 * Obtiene todos los usuarios y valida credenciales localmente.
 */

import axios from 'axios'

const API_URL = import.meta.env.VITE_API_BASE_URL + '/Usuarios'
const SESSION_KEY = 'kia_user'

// Validar credenciales contra MockAPI
export async function login(username, password) {
  try {
    // Obtener TODOS los usuarios
    const response = await axios.get(API_URL, {
      timeout: 5000
    })

    const usuarios = response.data

    // Buscar usuario por username y password
    const user = usuarios.find(
      u => u.username === username && u.password === password
    )

    if (user) {
      const sessionData = {
        id: user.id,
        username: user.username,
        nombre: user.nombre,
        rol: user.rol,
        email: user.email
      }
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionData))
      return { success: true, user: sessionData }
    }

    // Usuario no encontrado o contraseña incorrecta
    return { success: false, message: 'Usuario o contraseña incorrectos.' }

  } catch (error) {
    console.error('Error al conectar con MockAPI:', error)
    return { success: false, message: 'Error de conexión. Intenta de nuevo.' }
  }
}

// Cerrar sesión
export function logout() {
  sessionStorage.removeItem(SESSION_KEY)
}

// Obtener usuario logueado
export function getCurrentUser() {
  const data = sessionStorage.getItem(SESSION_KEY)
  return data ? JSON.parse(data) : null
}

// Verificar si está autenticado
export function isAuthenticated() {
  return !!getCurrentUser()
}