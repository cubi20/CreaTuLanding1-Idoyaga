import { Link } from 'react-router-dom'

const Item = ({ product }) => {
  return (
    <div className="col-12 col-sm-6 col-lg-4 col-xl-3">
      <div className="card product-card h-100 bg-dark text-light border-secondary">
        <img src={product.img} className="card-img-top" alt={product.title} />
        <div className="card-body d-flex flex-column">
          <span className="badge bg-secondary align-self-start mb-2">{product.category}</span>
          <h5 className="card-title">{product.title}</h5>
          <p className="card-text fw-bold text-success fs-4 mt-auto mb-3">
            ${product.price.toLocaleString('es-AR')}
          </p>
          <Link to={`/item/${product.id}`} className="btn btn-success w-100">
            Ver detalle
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Item
