import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import ItemCount from './ItemCount'

const ItemDetail = ({ product }) => {
  const { addItem } = useCart()
  const [quantityAdded, setQuantityAdded] = useState(0)

  const handleAdd = (quantity) => {
    setQuantityAdded(quantity)
    addItem(product, quantity)
  }

  return (
    <div className="row g-4 align-items-center">
      <div className="col-md-6">
        <img src={product.img} className="img-fluid rounded w-100" alt={product.title} />
      </div>
      <div className="col-md-6 text-light">
        <span className="badge bg-secondary mb-2">{product.category}</span>
        <h2 className="fw-bold">{product.title}</h2>
        <p className="opacity-75">{product.description}</p>
        <p className="fs-3 fw-bold text-success">${product.price.toLocaleString('es-AR')}</p>
        <p className="small opacity-75">
          {product.stock > 0 ? `Stock disponible: ${product.stock}` : 'Producto sin stock'}
        </p>

        {quantityAdded > 0 ? (
          // Renderizado condicional: una vez agregado, se oculta el ItemCount y se ofrecen los siguientes pasos.
          <div className="d-flex flex-column gap-2" style={{ maxWidth: '260px' }}>
            <p className="text-success fw-semibold mb-1">
              Agregaste {quantityAdded} unidad(es) al carrito ✔
            </p>
            <Link to="/cart" className="btn btn-success">Ir al carrito</Link>
            <Link to="/" className="btn btn-outline-light">Seguir comprando</Link>
          </div>
        ) : (
          <>
            <ItemCount stock={product.stock} initial={1} onAdd={handleAdd} />
            <Link to="/" className="btn btn-outline-light mt-3">← Volver al catálogo</Link>
          </>
        )}
      </div>
    </div>
  )
}

export default ItemDetail
