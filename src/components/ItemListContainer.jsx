import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getProducts, getProductsByCategory } from '../services/firestore'
import ItemList from './ItemList'
import Loader from './Loader'

const ItemListContainer = ({ greeting }) => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { categoryId } = useParams()

  // categoryId va en las dependencias: al cambiar de categoría se vuelve a pedir el listado a Firestore.
  useEffect(() => {
    let active = true
    const request = categoryId ? getProductsByCategory(categoryId) : getProducts()
    request
      .then((data) => { if (active) { setProducts(data); setError(null) } })
      .catch(() => { if (active) setError('No pudimos cargar los productos. Intentá de nuevo más tarde.') })
      .finally(() => { if (active) setLoading(false) })

    return () => { active = false }
  }, [categoryId])

  return (
    <section className="catalog-section">
      <div className="container py-5">
        <h1 className="display-5 fw-bold text-light text-center mb-5">{greeting}</h1>
        {loading && <Loader message="Cargando productos..." />}
        {!loading && error && (
          <p className="text-center text-danger opacity-75">{error}</p>
        )}
        {!loading && !error && <ItemList products={products} />}
      </div>
    </section>
  )
}

export default ItemListContainer
