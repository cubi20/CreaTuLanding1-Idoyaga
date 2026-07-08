import { collection, doc, setDoc, getDocs } from 'firebase/firestore'
import { db } from './firebase'
import { products } from '../data/products'

// Carga el catálogo base en la colección "products".
// Es idempotente: si la colección ya tiene datos, no vuelve a cargar (evita duplicados).
// Usa setDoc con id explícito ('1'..'9') para que los ids sean predecibles y re-ejecutable.
export const seedProducts = async () => {
  const productsRef = collection(db, 'products')
  const snapshot = await getDocs(productsRef)

  if (!snapshot.empty) {
    return { seeded: false, count: snapshot.size }
  }

  await Promise.all(
    products.map((product) => {
      const { id, ...data } = product
      return setDoc(doc(db, 'products', id), data)
    })
  )

  return { seeded: true, count: products.length }
}
