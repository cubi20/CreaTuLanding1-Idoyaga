# NovaTech — Crea Tu Landing (React JS, CoderHouse)

Tienda gamer desarrollada como Proyecto Final de la Diplomatura. **Entrega 2: Navega las rutas.**

## Stack

- React 19 + Vite 8
- React Router DOM 7
- Bootstrap 5
- react-icons

## Qué incluye esta entrega

- **React Router** con `BrowserRouter`, `Routes` y `Route`, más una ruta 404 (`path="*"`).
- Rutas: `/` (catálogo completo), `/category/:categoryId` (catálogo filtrado), `/item/:itemId` (detalle).
- **Separación container / presentación:**
  - Containers (estado + efectos): `ItemListContainer`, `ItemDetailContainer`.
  - Presentación: `ItemList`, `Item`, `ItemDetail`, `ItemCount`, `NavBar`, `CartWidget`, `NotFound`.
- Llamadas asíncronas con **Promises + setTimeout** en `src/asyncMock.js` (`getProducts`, `getProductsByCategory`, `getProductById`).
- Listado con `Array.map()` y prop `key`.
- `useParams()` para leer el segmento de la URL, usado en el array de dependencias del `useEffect`.
- `ItemCount` dentro de `ItemDetail` (preparado para conectar al carrito en la próxima entrega).

## Cómo correr

```bash
npm install
npm run dev
```

## Rutas

| Ruta                       | Vista                          |
|----------------------------|--------------------------------|
| `/`                        | Catálogo completo              |
| `/category/:categoryId`    | Catálogo filtrado por categoría|
| `/item/:itemId`            | Detalle de producto            |
| `*`                        | 404 Not Found                  |

Categorías disponibles: `consolas`, `pc-gaming`, `accesorios`.
