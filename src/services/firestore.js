import {
  collection,
  getDocs,
  getDoc,
  doc,
  query,
  where,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './firebase'

// --- Productos (colección "products") ---

// Trae todos los productos del catálogo.
export const getProducts = async () => {
  const productsRef = collection(db, 'products')
  const snapshot = await getDocs(productsRef)
  return snapshot.docs.map((document) => ({ id: document.id, ...document.data() }))
}

// Trae los productos de una categoría usando una query con where().
export const getProductsByCategory = async (categoryId) => {
  const productsRef = collection(db, 'products')
  const filtered = query(productsRef, where('category', '==', categoryId))
  const snapshot = await getDocs(filtered)
  return snapshot.docs.map((document) => ({ id: document.id, ...document.data() }))
}

// Trae un producto por su id de documento. Rechaza si no existe.
export const getProductById = async (itemId) => {
  const productRef = doc(db, 'products', itemId)
  const snapshot = await getDoc(productRef)
  if (!snapshot.exists()) {
    throw new Error('Producto no encontrado')
  }
  return { id: snapshot.id, ...snapshot.data() }
}

// --- Órdenes (colección "orders") ---

// Crea un documento de orden al confirmar una compra y devuelve el id generado por Firestore.
export const createOrder = async (order) => {
  const ordersRef = collection(db, 'orders')
  const orderRef = await addDoc(ordersRef, { ...order, date: serverTimestamp() })
  return orderRef.id
}
