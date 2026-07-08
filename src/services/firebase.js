import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'

// Las credenciales se cargan desde variables de entorno (archivo .env, ver .env.example).
// El .env está en .gitignore para no exponer las credenciales en el repositorio público.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

// Aviso claro en consola si todavía no se configuró el .env (evita pantallas en blanco confusas).
if (!firebaseConfig.projectId) {
  console.warn(
    '[NovaTech] Falta configurar Firebase. Copiá .env.example a .env y completá tus credenciales.'
  )
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
