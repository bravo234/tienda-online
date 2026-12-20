// Catálogo de productos (en una app real vendría de una API o base de datos)
export const productos = [
  { id: 1, nombre: "Audífonos inalámbricos", categoria: "Tecnología", precio: 34990, emoji: "🎧", color: "#e0e7ff", stock: 8 },
  { id: 2, nombre: "Teclado mecánico", categoria: "Tecnología", precio: 54990, emoji: "⌨️", color: "#dbeafe", stock: 5 },
  { id: 3, nombre: "Mouse ergonómico", categoria: "Tecnología", precio: 19990, emoji: "🖱️", color: "#e0f2fe", stock: 12 },
  { id: 4, nombre: "Smartwatch deportivo", categoria: "Tecnología", precio: 79990, emoji: "⌚", color: "#ede9fe", stock: 3 },
  { id: 5, nombre: "Polerón con capucha", categoria: "Ropa", precio: 24990, emoji: "🧥", color: "#fce7f3", stock: 10 },
  { id: 6, nombre: "Zapatillas urbanas", categoria: "Ropa", precio: 49990, emoji: "👟", color: "#ffe4e6", stock: 6 },
  { id: 7, nombre: "Gorro de lana", categoria: "Ropa", precio: 9990, emoji: "🧢", color: "#fef3c7", stock: 15 },
  { id: 8, nombre: "Mochila para notebook", categoria: "Accesorios", precio: 29990, emoji: "🎒", color: "#dcfce7", stock: 7 },
  { id: 9, nombre: "Botella térmica", categoria: "Accesorios", precio: 12990, emoji: "🧴", color: "#ccfbf1", stock: 20 },
  { id: 10, nombre: "Lentes de sol", categoria: "Accesorios", precio: 17990, emoji: "🕶️", color: "#f1f5f9", stock: 9 },
  { id: 11, nombre: "Taza para café", categoria: "Hogar", precio: 6990, emoji: "☕", color: "#fef9c3", stock: 25 },
  { id: 12, nombre: "Planta de escritorio", categoria: "Hogar", precio: 8990, emoji: "🪴", color: "#d9f99d", stock: 11 },
];

export const categorias = ["Todas", ...new Set(productos.map((p) => p.categoria))];

// Formatea números como pesos chilenos: 34990 → "$34.990"
export const formatoPrecio = (valor) =>
  new Intl.NumberFormat("es-CL", { style: "currency", currency: "CLP" }).format(valor);
