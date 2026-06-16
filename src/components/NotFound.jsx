import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <section className="container text-center py-5">
      <h1 className="display-1 fw-bold text-success">404</h1>
      <p className="lead text-light">La página que buscás no existe.</p>
      <Link to="/" className="btn btn-success">Volver al inicio</Link>
    </section>
  )
}

export default NotFound
