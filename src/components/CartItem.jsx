import { useCart } from '../context/CartContext'

const CartItem = ({ item }) => {
  const { removeItem } = useCart()
  const subtotal = item.price * item.quantity

  return (
    <div className="card bg-dark text-light border-secondary">
      <div className="card-body d-flex align-items-center gap-3 flex-wrap">
        <img
          src={item.img}
          alt={item.title}
          className="rounded"
          style={{ width: '80px', height: '80px', objectFit: 'cover' }}
        />
        <div className="flex-grow-1">
          <h5 className="mb-1">{item.title}</h5>
          <p className="mb-0 opacity-75 small">
            ${item.price.toLocaleString('es-AR')} x {item.quantity} unidad(es)
          </p>
        </div>
        <div className="text-end">
          <p className="fw-bold text-success mb-2">
            ${subtotal.toLocaleString('es-AR')}
          </p>
          <button
            className="btn btn-sm btn-outline-danger"
            onClick={() => removeItem(item.id)}
          >
            Quitar
          </button>
        </div>
      </div>
    </div>
  )
}

export default CartItem
