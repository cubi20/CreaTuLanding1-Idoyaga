import { createContext, useContext } from 'react'

// Definición del contexto y hook de consumo.
// Se separa del provider para que ningún archivo mezcle componentes con no-componentes
// (evita el warning de react-refresh y deja el lint prolijo).
export const CartContext = createContext()

export const useCart = () => useContext(CartContext)
