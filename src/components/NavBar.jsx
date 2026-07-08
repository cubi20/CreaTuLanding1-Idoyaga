import { Link, NavLink } from 'react-router-dom'
import CartWidget from './CartWidget'

const categories = [
  { id: 'consolas', label: 'Consolas' },
  { id: 'pc-gaming', label: 'PC Gaming' },
  { id: 'accesorios', label: 'Accesorios' },
]

const NavBar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
        <Link className="navbar-brand" to="/">🎮 NovaTech</Link>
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
            {categories.map((cat) => (
              <li className="nav-item" key={cat.id}>
                <NavLink className="nav-link" to={`/category/${cat.id}`}>{cat.label}</NavLink>
              </li>
            ))}
          </ul>
          <Link to="/cart" className="text-decoration-none">
            <CartWidget />
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default NavBar
