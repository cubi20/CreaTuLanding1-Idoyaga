# NovaTech — Proyecto Final (React JS, CoderHouse)

Tienda gamer desarrollada como **Proyecto Final** de la Diplomatura de React JS.
Single Page Application de e-commerce con catálogo dinámico, carrito global y backend en **Firebase / Firestore**.

## Stack

- React 19 + Vite 8
- React Router DOM 7
- Context API (estado global del carrito)
- Firebase 12 / Firestore (base de datos)
- Bootstrap 5 + react-icons

## Cómo correr el proyecto

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar credenciales de Firebase (ver sección siguiente)
cp .env.example .env
# ...y completar el .env con tus datos

# 3. Levantar el proyecto
npm run dev

# 4. Cargar los productos en Firestore (una sola vez): entrar a http://localhost:5173/seed
#    y tocar "Cargar productos en Firestore".
```

## Configuración de Firebase (paso a paso)

1. Entrá a [console.firebase.google.com](https://console.firebase.google.com) y creá un proyecto nuevo.
2. Dentro del proyecto, andá a **Compilación → Firestore Database → Crear base de datos**. Elegí el modo de prueba (test mode) para la evaluación.
3. Agregá una app web: ícono `</>` en "Descripción general del proyecto". Registrá la app y copiá el objeto `firebaseConfig`.
4. Copiá `.env.example` a `.env` y pegá cada valor en su variable (`VITE_FIREBASE_API_KEY`, etc.).
5. Reiniciá `npm run dev` para que tome las variables de entorno.
6. Entrá a `/seed` y cargá los productos (paso idempotente: si ya hay datos, no duplica).

> El archivo `.env` está en `.gitignore`, así que las credenciales **no** quedan en el repo público.
> Como pide la consigna, se envían al profesor por separado en la entrega.

## Estructura del proyecto

```
src/
├── components/
│   ├── NavBar.jsx            # navegación + CartWidget
│   ├── CartWidget.jsx        # ícono del carrito con total de unidades (context)
│   ├── ItemListContainer.jsx # container: pide el listado a Firestore
│   ├── ItemList.jsx          # presentación: mapea productos
│   ├── Item.jsx              # presentación: card de producto
│   ├── ItemDetailContainer.jsx # container: pide el detalle a Firestore
│   ├── ItemDetail.jsx        # presentación: detalle + agregar al carrito
│   ├── ItemCount.jsx         # selector de cantidad con validaciones
│   ├── Cart.jsx              # vista del carrito (items, subtotales, total)
│   ├── CartItem.jsx          # línea de producto dentro del carrito
│   ├── CheckoutForm.jsx      # formulario de compra → genera la orden en Firestore
│   ├── Loader.jsx            # spinner reutilizable
│   ├── Seeder.jsx            # utilidad admin para cargar la base (/seed)
│   └── NotFound.jsx          # ruta 404
├── context/
│   ├── CartContext.js        # definición del contexto + hook useCart
│   └── CartProvider.jsx      # provider con el estado y las operaciones del carrito
├── services/
│   ├── firebase.js           # inicialización de Firebase + Firestore (db)
│   ├── firestore.js          # consultas de productos y creación de órdenes
│   └── seed.js               # carga inicial del catálogo en Firestore
├── data/
│   └── products.js           # catálogo base (fuente del seed)
├── App.jsx                   # rutas
└── main.jsx                  # BrowserRouter + CartProvider
```

## Rutas

| Ruta                     | Vista                                   |
|--------------------------|-----------------------------------------|
| `/`                      | Catálogo completo                       |
| `/category/:categoryId`  | Catálogo filtrado por categoría         |
| `/item/:itemId`          | Detalle de producto                     |
| `/cart`                  | Carrito de compras                      |
| `/checkout`              | Formulario de compra + orden            |
| `/seed`                  | Carga inicial de datos (admin)          |
| `*`                      | 404 Not Found                           |

Categorías: `consolas`, `pc-gaming`, `accesorios`.

## Cómo se cumple la consigna

- **Listado y detalle dinámicos** con separación container / presentación (`ItemListContainer`/`ItemList`, `ItemDetailContainer`/`ItemDetail`).
- **ItemCount** con validaciones (mínimo 1, máximo según stock) y se **oculta en el ItemDetail luego de agregar** al carrito.
- **Navegación SPA** con React Router (sin recargas), enlaces desde el `NavBar`.
- **Carrito global con Context**: `CartProvider` guarda el estado; `Cart` muestra productos, cantidades, subtotales y total; `CartWidget` muestra el total de unidades.
- **Firestore**: colección `products` para el catálogo (consultas desde React) y colección `orders` donde se **genera un documento al confirmar la compra** con el detalle.
- **Experiencia de usuario**: renderizado condicional para loaders, "producto sin stock" y "carrito vacío"; al finalizar se le muestra al usuario el **ID de la orden** generada en Firestore.
- **Convenciones**: arrow functions, nombres de componentes/props según el curso, arquitectura por carpetas.

## Deploy

Para testear que no haya errores, se puede desplegar gratis en Vercel o Netlify.
Recordá cargar las mismas variables de entorno (`VITE_FIREBASE_*`) en el panel del servicio de hosting.
