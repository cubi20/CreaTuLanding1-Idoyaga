import Item from './Item'

const ItemList = ({ products }) => {
  if (products.length === 0) {
    return <p className="text-light text-center opacity-75">No hay productos en esta categoría.</p>
  }

  return (
    <div className="row g-4">
      {products.map((product) => (
        <Item key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ItemList
