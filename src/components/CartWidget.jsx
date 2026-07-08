import { BsCart3 } from 'react-icons/bs'
import { useCart } from '../context/CartContext'

const CartWidget = () => {
  const { getTotalQuantity } = useCart()
  const totalQuantity = getTotalQuantity()

  return (
    <div className="d-flex align-items-center text-light position-relative">
      <BsCart3 size={24} />
      {totalQuantity > 0 && (
        <span className="badge bg-danger rounded-pill ms-1">{totalQuantity}</span>
      )}
    </div>
  )
}

export default CartWidget
