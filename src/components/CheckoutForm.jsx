import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { createOrder } from '../services/firestore'
import Loader from './Loader'

const CheckoutForm = () => {
  const { cart, getTotalPrice, getTotalQuantity, clearCart } = useCart()

  const [buyer, setBuyer] = useState({ name: '', phone: '', email: '', confirmEmail: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [orderId, setOrderId] = useState(null)

  const handleChange = (event) => {
    const { name, value } = event.target
    setBuyer((prev) => ({ ...prev, [name]: value }))
  }

  // Validaciones básicas del formulario antes de generar la orden.
  const validate = () => {
    if (!buyer.name.trim() || !buyer.phone.trim() || !buyer.email.trim()) {
      return 'Completá todos los campos.'
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(buyer.email)) {
      return 'El email no tiene un formato válido.'
    }
    if (buyer.email !== buyer.confirmEmail) {
      return 'Los emails no coinciden.'
    }
    return ''
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const validationError = validate()
    if (validationError) {
      setError(validationError)
      return
    }

    setError('')
    setLoading(true)

    // Detalle de la compra que se registra en el documento de Firestore.
    const order = {
      buyer: { name: buyer.name, phone: buyer.phone, email: buyer.email },
      items: cart.map((item) => ({
        id: item.id,
        title: item.title,
        price: item.price,
        quantity: item.quantity,
      })),
      total: getTotalPrice(),
    }

    try {
      const id = await createOrder(order)
      setOrderId(id)
      clearCart()
    } catch {
      setError('Hubo un problema al generar la orden. Intentá de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  // Renderizado condicional: compra confirmada → se muestra el id de la orden generada en Firestore.
  if (orderId) {
    return (
      <section className="container py-5 text-light text-center">
        <h2 className="fw-bold text-success mb-3">¡Gracias por tu compra! 🎉</h2>
        <p className="opacity-75">Tu orden se generó correctamente. Guardá este número:</p>
        <p className="fs-5">
          ID de la orden: <span className="fw-bold text-success">{orderId}</span>
        </p>
        <Link to="/" className="btn btn-success mt-3">Volver al catálogo</Link>
      </section>
    )
  }

  // Renderizado condicional: loader mientras se genera la orden.
  if (loading) {
    return <Loader message="Generando tu orden..." />
  }

  // Renderizado condicional: no se puede finalizar una compra con el carrito vacío.
  if (getTotalQuantity() === 0) {
    return (
      <section className="container py-5 text-light text-center">
        <h2 className="fw-bold mb-3">No hay nada para comprar 🛒</h2>
        <p className="opacity-75 mb-4">Agregá productos antes de finalizar la compra.</p>
        <Link to="/" className="btn btn-success">Ver catálogo</Link>
      </section>
    )
  }

  return (
    <section className="container py-5 text-light">
      <h2 className="fw-bold mb-4">Finalizar compra</h2>

      <div className="row g-4">
        <div className="col-md-7">
          <form onSubmit={handleSubmit} className="d-flex flex-column gap-3">
            <div>
              <label className="form-label">Nombre y apellido</label>
              <input
                type="text"
                name="name"
                className="form-control"
                value={buyer.name}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="form-label">Teléfono</label>
              <input
                type="tel"
                name="phone"
                className="form-control"
                value={buyer.phone}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={buyer.email}
                onChange={handleChange}
              />
            </div>
            <div>
              <label className="form-label">Repetir email</label>
              <input
                type="email"
                name="confirmEmail"
                className="form-control"
                value={buyer.confirmEmail}
                onChange={handleChange}
              />
            </div>

            {error && <p className="text-danger mb-0">{error}</p>}

            <button type="submit" className="btn btn-success">Confirmar compra</button>
            <Link to="/cart" className="btn btn-outline-light">Volver al carrito</Link>
          </form>
        </div>

        <div className="col-md-5">
          <div className="card bg-dark text-light border-secondary">
            <div className="card-body">
              <h5 className="mb-3">Resumen</h5>
              {cart.map((item) => (
                <div key={item.id} className="d-flex justify-content-between small opacity-75 mb-1">
                  <span>{item.title} x{item.quantity}</span>
                  <span>${(item.price * item.quantity).toLocaleString('es-AR')}</span>
                </div>
              ))}
              <hr className="border-secondary" />
              <div className="d-flex justify-content-between fw-bold">
                <span>Total</span>
                <span className="text-success">${getTotalPrice().toLocaleString('es-AR')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CheckoutForm
