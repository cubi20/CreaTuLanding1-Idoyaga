const products = [
  {
    id: '1',
    title: 'PlayStation 5 Slim',
    category: 'consolas',
    price: 850000,
    stock: 8,
    img: 'https://placehold.co/600x400/1a1a2e/28a745?text=PS5+Slim',
    description: 'Consola PlayStation 5 Slim con lectora de discos, mando DualSense y SSD ultrarrápido para cargas casi instantáneas.',
  },
  {
    id: '2',
    title: 'Xbox Series X',
    category: 'consolas',
    price: 790000,
    stock: 5,
    img: 'https://placehold.co/600x400/1a1a2e/28a745?text=Xbox+Series+X',
    description: 'La Xbox más potente, con 12 teraflops, 4K nativo a 120 FPS y compatibilidad con miles de títulos.',
  },
  {
    id: '3',
    title: 'Nintendo Switch OLED',
    category: 'consolas',
    price: 520000,
    stock: 12,
    img: 'https://placehold.co/600x400/1a1a2e/28a745?text=Switch+OLED',
    description: 'Pantalla OLED de 7 pulgadas, modo dock y portátil, con audio mejorado para jugar donde quieras.',
  },
  {
    id: '4',
    title: 'Notebook Gamer RTX 4060',
    category: 'pc-gaming',
    price: 1450000,
    stock: 4,
    img: 'https://placehold.co/600x400/16213e/6c63ff?text=Notebook+Gamer',
    description: 'Notebook gamer con RTX 4060, pantalla 165Hz, 16GB RAM y SSD de 1TB. Lista para alto rendimiento.',
  },
  {
    id: '5',
    title: 'Placa de Video RTX 4070',
    category: 'pc-gaming',
    price: 980000,
    stock: 6,
    img: 'https://placehold.co/600x400/16213e/6c63ff?text=RTX+4070',
    description: 'GPU RTX 4070 con ray tracing y DLSS 3 para gaming en 1440p a máximos detalles.',
  },
  {
    id: '6',
    title: 'Monitor 27" 240Hz',
    category: 'pc-gaming',
    price: 410000,
    stock: 9,
    img: 'https://placehold.co/600x400/16213e/6c63ff?text=Monitor+240Hz',
    description: 'Monitor de 27 pulgadas, 240Hz y 1ms de respuesta. Ideal para competitivo y FPS.',
  },
  {
    id: '7',
    title: 'Auriculares Gamer 7.1',
    category: 'accesorios',
    price: 95000,
    stock: 20,
    img: 'https://placehold.co/600x400/0f0f1a/dc3545?text=Auriculares',
    description: 'Sonido envolvente 7.1, micrófono con cancelación de ruido y almohadillas de espuma viscoelástica.',
  },
  {
    id: '8',
    title: 'Teclado Mecánico RGB',
    category: 'accesorios',
    price: 120000,
    stock: 15,
    img: 'https://placehold.co/600x400/0f0f1a/dc3545?text=Teclado+RGB',
    description: 'Teclado mecánico switch red, retroiluminación RGB por tecla y construcción en aluminio.',
  },
  {
    id: '9',
    title: 'Mouse Inalámbrico 26K DPI',
    category: 'accesorios',
    price: 78000,
    stock: 18,
    img: 'https://placehold.co/600x400/0f0f1a/dc3545?text=Mouse+Gamer',
    description: 'Mouse inalámbrico ultraliviano, sensor de 26.000 DPI y hasta 90 horas de batería.',
  },
]

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products), 500)
  })
}

export const getProductsByCategory = (categoryId) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.filter((product) => product.category === categoryId))
    }, 500)
  })
}

export const getProductById = (itemId) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const product = products.find((product) => product.id === itemId)
      product ? resolve(product) : reject(new Error('Producto no encontrado'))
    }, 500)
  })
}
