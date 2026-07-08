import { useState } from 'react'
import { Link } from 'react-router-dom'
import { seedProducts } from '../services/seed'

// Utilidad interna (ruta /seed, no linkeada en el NavBar) para cargar el catálogo en Firestore una sola vez.
const Seeder = () => {
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  const handleSeed = async () => {
    setStatus('loading')
    setMessage('')
    try {
      const result = await seedProducts()
      setStatus('done')
      setMessage(
        result.seeded
          ? `Se cargaron ${result.count} productos en Firestore ✔`
          : `La colección ya tenía ${result.count} productos. No se cargó nada (para evitar duplicados).`
      )
    } catch {
      setStatus('error')
      setMessage('No se pudo cargar la base. Revisá tus credenciales de Firebase en el archivo .env.')
    }
  }

  return (
    <section className="container py-5 text-light" style={{ maxWidth: '640px' }}>
      <h2 className="fw-bold mb-3">Carga inicial de datos (admin)</h2>
      <p className="opacity-75">
        Herramienta interna para poblar la colección <code>products</code> en Firestore.
        Se ejecuta una sola vez; después de cargar podés eliminar esta ruta si querés.
      </p>
      <button className="btn btn-success" onClick={handleSeed} disabled={status === 'loading'}>
        {status === 'loading' ? 'Cargando...' : 'Cargar productos en Firestore'}
      </button>
      {message && (
        <p className={`mt-3 ${status === 'error' ? 'text-danger' : 'text-success'}`}>{message}</p>
      )}
      <div className="mt-4">
        <Link to="/" className="btn btn-outline-light">Volver al catálogo</Link>
      </div>
    </section>
  )
}

export default Seeder
