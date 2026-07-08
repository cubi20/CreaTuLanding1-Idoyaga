import { Routes, Route, useLocation } from 'react-router-dom'
import NavBar from './components/NavBar'
import ItemListContainer from './components/ItemListContainer'
import ItemDetailContainer from './components/ItemDetailContainer'
import Cart from './components/Cart'
import CheckoutForm from './components/CheckoutForm'
import Seeder from './components/Seeder'
import NotFound from './components/NotFound'

function App() {
  // La key por pathname remonta el container al navegar y reinicia su estado de carga.
  const { pathname } = useLocation()

  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<ItemListContainer greeting="¡Bienvenido a NovaTech! 🎮" />} />
        <Route path="/category/:categoryId" element={<ItemListContainer key={pathname} greeting="Catálogo NovaTech 🎮" />} />
        <Route path="/item/:itemId" element={<ItemDetailContainer key={pathname} />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<CheckoutForm />} />
        <Route path="/seed" element={<Seeder />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
