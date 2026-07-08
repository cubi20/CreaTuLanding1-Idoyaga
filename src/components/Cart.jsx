import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import CartItem from './CartItem'

const Cart = () => {
  const { cart, clearCart, getTotalQuantity, getTotalPrice } = useCart()

  // Renderizado condicional: mensaje de carrito vacío.
  if (getTotalQuantity() === 0) {
    return (
      <section className="container text-center py-5 text-light">
        <h2 className="fw-bold mb-3">Tu carrito está vacío 🛒</h2>
        <p className="opacity-75 mb-4">Todavía no agregaste productos.</p>
        <Link to="/" className="btn btn-success">Ver catálogo</Link>
      </section>
    )
  }

  return (
    <section className="container py-5 text-light">
      <h2 className="fw-bold mb-4">Tu carrito</h2>

      <div className="d-flex flex-column gap-3">
        {cart.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center mt-4 gap-3">
        <div>
          <p className="mb-1 opacity-75">Total de unidades: {getTotalQuantity()}</p>
          <p className="fs-4 fw-bold text-success mb-0">
            Total: ${getTotalPrice().toLocaleString('es-AR')}
          </p>
        </div>
        <div className="d-flex gap-2">
          <button className="btn btn-outline-danger" onClick={clearCart}>
            Vaciar carrito
          </button>
          <Link to="/checkout" className="btn btn-success">
            Finalizar compra
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Cart
