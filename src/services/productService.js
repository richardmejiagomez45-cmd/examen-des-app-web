/**
 * productService.js
 * Servicio para consumir productos desde MockAPI
 */

import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
const PRODUCTS_ENDPOINT = '/productos'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Obtener todos los productos
export async function getProducts() {
  try {
    const response = await apiClient.get(PRODUCTS_ENDPOINT)
    console.log('Productos cargados:', response.data)
    return response.data
  } catch (error) {
    console.error('Error obteniendo productos:', error.message)
    throw error
  }
}

// Obtener producto por ID
export async function getProductById(id) {
  try {
    const response = await apiClient.get(`${PRODUCTS_ENDPOINT}/${id}`)
    return response.data
  } catch (error) {
    console.error('Error obteniendo producto:', error)
    throw error
  }
}

// Crear producto
export async function createProduct(productData) {
  try {
    const response = await apiClient.post(PRODUCTS_ENDPOINT, productData)
    return response.data
  } catch (error) {
    console.error('Error creando producto:', error)
    throw error
  }
}

// Actualizar producto
export async function updateProduct(id, productData) {
  try {
    const response = await apiClient.put(`${PRODUCTS_ENDPOINT}/${id}`, productData)
    return response.data
  } catch (error) {
    console.error('Error actualizando producto:', error)
    throw error
  }
}

// Eliminar producto
export async function deleteProduct(id) {
  try {
    await apiClient.delete(`${PRODUCTS_ENDPOINT}/${id}`)
    return true
  } catch (error) {
    console.error('Error eliminando producto:', error)
    throw error
  }
}