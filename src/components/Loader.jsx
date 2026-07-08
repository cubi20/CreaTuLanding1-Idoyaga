// Loader reutilizable con spinner de Bootstrap, usado en los estados de carga (renderizado condicional).
const Loader = ({ message = 'Cargando...' }) => {
  return (
    <div className="text-center text-light py-5">
      <div className="spinner-border text-success" role="status">
        <span className="visually-hidden">Cargando</span>
      </div>
      <p className="mt-3 opacity-75">{message}</p>
    </div>
  )
}

export default Loader
