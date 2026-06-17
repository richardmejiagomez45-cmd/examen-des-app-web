/**
 * userService.js
 * Servicio para consumir la API de usuarios en MockAPI
 */

import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
const USERS_ENDPOINT = '/Usuarios'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

export async function getUsers() {
  try {
    const response = await apiClient.get(USERS_ENDPOINT)
    console.log('Usuarios cargados:', response.data)
    return response.data
  } catch (error) {
    console.error('Error obteniendo usuarios:', error.message)
    throw error
  }
}

export async function getUserById(id) {
  try {
    const response = await apiClient.get(`${USERS_ENDPOINT}/${id}`)
    return response.data
  } catch (error) {
    console.error('Error obteniendo usuario:', error)
    throw error
  }
}

export async function createUser(userData) {
  try {
    const response = await apiClient.post(USERS_ENDPOINT, userData)
    return response.data
  } catch (error) {
    console.error('Error creando usuario:', error)
    throw error
  }
}

export async function updateUser(id, userData) {
  try {
    const response = await apiClient.put(`${USERS_ENDPOINT}/${id}`, userData)
    return response.data
  } catch (error) {
    console.error('Error actualizando usuario:', error)
    throw error
  }
}

export async function deleteUser(id) {
  try {
    await apiClient.delete(`${USERS_ENDPOINT}/${id}`)
    return true
  } catch (error) {
    console.error('Error eliminando usuario:', error)
    throw error
  }
}