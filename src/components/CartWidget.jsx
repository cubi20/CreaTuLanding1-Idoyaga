import { BsCart3 } from 'react-icons/bs'

const CartWidget = () => {
  return (
    <div className="d-flex align-items-center text-light position-relative">
      <BsCart3 size={24} />
      <span className="badge bg-danger rounded-pill ms-1">0</span>
    </div>
  )
}

export default CartWidget