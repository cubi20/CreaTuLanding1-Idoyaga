import { Link } from 'react-router-dom'
import ItemCount from './ItemCount'

const ItemDetail = ({ product }) => {
  const handleAdd = (quantity) => {
    console.log(`Agregaste ${quantity} unidad(es) de ${product.title} al carrito`)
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
        <p className="small opacity-75">Stock disponible: {product.stock}</p>
        <ItemCount stock={product.stock} initial={1} onAdd={handleAdd} />
        <Link to="/" className="btn btn-outline-light mt-3">← Volver al catálogo</Link>
      </div>
    </div>
  )
}

export default ItemDetail
