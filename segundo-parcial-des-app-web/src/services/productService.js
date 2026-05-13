/**
 * productService.js
 * Servicio para gestión de productos con LocalStorage (CRUD simulado).
 * Los datos iniciales se cargan desde products.json y se persisten en LocalStorage.
 * NOTA: Esta simulación es solo con fines educativos.
 */

import initialProducts from '@/data/products.json'

const STORAGE_KEY = 'kia_products'

// Precargar datos en LocalStorage si no existen
export function initProducts() {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts))
  }
}

// Obtener todos los productos
export function getProducts() {
  const data = localStorage.getItem(STORAGE_KEY)
  return data ? JSON.parse(data) : []
}

// Obtener producto por ID
export function getProductById(id) {
  const products = getProducts()
  return products.find(p => p.id === id) || null
}

// Crear producto
export function createProduct(product) {
  const products = getProducts()
  const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1
  const newProduct = { ...product, id: newId }
  products.push(newProduct)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
  return newProduct
}

// Actualizar producto
export function updateProduct(id, updatedData) {
  const products = getProducts()
  const index = products.findIndex(p => p.id === id)
  if (index !== -1) {
    products[index] = { ...products[index], ...updatedData, id }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
    return products[index]
  }
  return null
}

// Eliminar producto
export function deleteProduct(id) {
  const products = getProducts()
  const filtered = products.filter(p => p.id !== id)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered))
}

// Resetear al estado inicial (desde JSON)
export function resetProducts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProducts))
}
