import { useState } from 'react'

const ItemCount = ({ stock, initial, onAdd }) => {
  const [count, setCount] = useState(initial)

  const increment = () => {
    if (count < stock) setCount(count + 1)
  }

  const decrement = () => {
    if (count > 1) setCount(count - 1)
  }

  return (
    <div className="d-flex flex-column gap-2" style={{ maxWidth: '220px' }}>
      <div className="btn-group" role="group">
        <button className="btn btn-outline-success" onClick={decrement}>−</button>
        <span className="btn btn-dark disabled fw-bold">{count}</span>
        <button className="btn btn-outline-success" onClick={increment}>+</button>
      </div>
      <button
        className="btn btn-success"
        onClick={() => onAdd(count)}
        disabled={stock === 0}
      >
        {stock === 0 ? 'Sin stock' : 'Agregar al carrito'}
      </button>
    </div>
  )
}

export default ItemCount
