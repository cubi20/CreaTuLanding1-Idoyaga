import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { getProductById } from '../services/firestore'
import ItemDetail from './ItemDetail'
import Loader from './Loader'

const ItemDetailContainer = () => {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const { itemId } = useParams()

  // itemId va en las dependencias: al cambiar de producto se vuelve a pedir el detalle a Firestore.
  useEffect(() => {
    let active = true
    getProductById(itemId)
      .then((data) => { if (active) setProduct(data) })
      .catch(() => { if (active) setProduct(null) })
      .finally(() => { if (active) setLoading(false) })

    return () => { active = false }
  }, [itemId])

  if (loading) {
    return <Loader message="Cargando producto..." />
  }

  if (!product) {
    return (
      <p className="text-light text-center py-5 opacity-75">
        Producto no encontrado.
      </p>
    )
  }

  return (
    <section className="container py-5">
      <ItemDetail product={product} />
    </section>
  )
}

export default ItemDetailContainer
