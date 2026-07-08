import { useState } from 'react'
import { CartContext } from './CartContext'

// Provider del carrito: guarda el estado global y expone las operaciones para manipularlo.
const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])

  // Agrega un producto. Si ya está en el carrito, suma la cantidad al existente.
  const addItem = (item, quantity) => {
    setCart((prev) => {
      const alreadyIn = prev.find((product) => product.id === item.id)
      if (alreadyIn) {
        return prev.map((product) =>
          product.id === item.id
            ? { ...product, quantity: product.quantity + quantity }
            : product
        )
      }
      return [...prev, { ...item, quantity }]
    })
  }

  // Elimina un producto del carrito por id.
  const removeItem = (itemId) => {
    setCart((prev) => prev.filter((product) => product.id !== itemId))
  }

  // Vacía todo el carrito.
  const clearCart = () => setCart([])

  // Indica si un producto ya está en el carrito (se usa para ocultar el ItemCount).
  const isInCart = (itemId) => cart.some((product) => product.id === itemId)

  // Total de unidades (para el CartWidget).
  const getTotalQuantity = () =>
    cart.reduce((total, product) => total + product.quantity, 0)

  // Total en pesos.
  const getTotalPrice = () =>
    cart.reduce((total, product) => total + product.price * product.quantity, 0)

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        clearCart,
        isInCart,
        getTotalQuantity,
        getTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export default CartProvider
