const ItemListContainer = ({ greeting }) => {
  return (
    <section className="hero-section">
      <div className="container text-center py-5">
        <span className="badge bg-success mb-3 px-3 py-2">🔥 NUEVO LOCAL ONLINE</span>
        <h1 className="display-3 fw-bold text-light mb-3">{greeting}</h1>
        <p className="lead text-light opacity-75 mb-4">
          Las mejores consolas, PC gaming y accesorios. Envíos a todo el país.
        </p>
        <div className="d-flex gap-3 justify-content-center flex-wrap">
          <button className="btn btn-success btn-lg px-4">Ver catálogo</button>
          <button className="btn btn-outline-light btn-lg px-4">Ofertas del día</button>
        </div>

        <div className="row mt-5 pt-4">
          <div className="col-md-4 mb-3">
            <div className="text-light">
              <h3 className="fw-bold text-success">🚚</h3>
              <h5>Envío gratis</h5>
              <p className="opacity-75 small">En compras superiores a $50.000</p>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="text-light">
              <h3 className="fw-bold text-success">💳</h3>
              <h5>12 cuotas sin interés</h5>
              <p className="opacity-75 small">Con todas las tarjetas</p>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="text-light">
              <h3 className="fw-bold text-success">🎮</h3>
              <h5>Productos originales</h5>
              <p className="opacity-75 small">Garantía oficial</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ItemListContainer