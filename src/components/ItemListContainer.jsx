import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getProducts, getProductsByCategory } from '../asyncMock'
import ItemList from './ItemList'

const ItemListContainer = ({ greeting }) => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { categoryId } = useParams()

  // categoryId va en las dependencias: al cambiar de categoría se vuelve a pedir el listado.
  useEffect(() => {
    let active = true
    const request = categoryId ? getProductsByCategory(categoryId) : getProducts()
    request
      .then((data) => { if (active) setProducts(data) })
      .finally(() => { if (active) setLoading(false) })

    return () => { active = false }
  }, [categoryId])

  return (
    <section className="catalog-section">
      <div className="container py-5">
        <h1 className="display-5 fw-bold text-light text-center mb-5">{greeting}</h1>
        {loading
          ? <p className="text-light text-center opacity-75">Cargando productos...</p>
          : <ItemList products={products} />}
      </div>
    </section>
  )
}

export default ItemListContainer
