import CartWidget from './CartWidget'

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
        <a className="navbar-brand" href="#home">🎮 NovaTech</a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><a className="nav-link" href="#consolas">Consolas</a></li>
            <li className="nav-item"><a className="nav-link" href="#pc-gaming">PC Gaming</a></li>
            <li className="nav-item"><a className="nav-link" href="#accesorios">Accesorios</a></li>
            <li className="nav-item"><a className="nav-link" href="#ofertas">Ofertas</a></li>
          </ul>
          <CartWidget />
        </div>
      </div>
    </nav>
  )
}

export default NavBar