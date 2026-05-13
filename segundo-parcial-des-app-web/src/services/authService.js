/**
 * authService.js
 * Servicio de autenticación simulada con archivo JSON local.
 * ADVERTENCIA: Esta validación es solo educativa y no representa
 * un sistema de autenticación real. No usar en producción.
 */

import usuarios from '@/data/usuarios.json'

const SESSION_KEY = 'kia_user'

// Validar credenciales contra usuarios.json
export function login(username, password) {
  const user = usuarios.find(
    u => u.username === username && u.password === password
  )
  if (user) {
    const sessionData = { id: user.id, username: user.username, nombre: user.nombre }
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(sessionData))
    return { success: true, user: sessionData }
  }
  return { success: false, message: 'Usuario o contraseña incorrectos.' }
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
