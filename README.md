# 🛍️ Tienda Online · React

Mini e-commerce hecho con **React** que tiene catálogo de productos, buscador, filtros y un carrito de compras que se guarda en el navegador.

🔗 **Demo en vivo:** https://bravo234.github.io/tienda-online/

![Captura de la tienda](img/captura.png)

## ✨ Funcionalidades

- 🔎 **Buscador** en tiempo real y **filtro por categoría**.
- ↕️ **Ordenar** por precio o por nombre.
- 🛒 **Carrito lateral**: agregar, sumar, restar y eliminar productos.
- 📦 Control de **stock**: no deja agregar más unidades de las disponibles.
- 💾 El carrito **se guarda en `localStorage`**, así que sigue ahí aunque recargues la página.
- 💲 Precios en pesos chilenos con `Intl.NumberFormat`.
- ⌨️ El carrito se cierra con la tecla Escape, y la tienda tiene etiquetas para lectores de pantalla.
- 🧪 **Tests** del reducer con `node:test`, que se ejecutan en GitHub Actions antes de cada publicación.

## 🧠 Conceptos de React que usa

| Concepto | Dónde |
|---|---|
| `useReducer` | Lógica del carrito en `carritoReducer.js` (función pura y testeable) |
| Context API + hook propio | `CarritoContext.jsx` → `useCarrito()` |
| `useMemo` | Filtrado y orden de productos en `App.jsx` |
| `useEffect` | Guardar en `localStorage` y escuchar la tecla Escape |
| Inmutabilidad | El reducer nunca modifica el estado anterior |

## 🛠️ Tecnologías

React 18 · Vite · CSS Grid/Flexbox · node:test · GitHub Actions · GitHub Pages

## 🚀 Cómo ejecutarlo

```bash
git clone https://github.com/bravo234/tienda-online.git
cd tienda-online
npm install
npm run dev      # abre http://localhost:5173/tienda-online/
npm test         # ejecuta los tests
```

## 📂 Estructura

```
src/
├── productos.js            # catálogo y formato de precios
├── carritoReducer.js       # lógica del carrito (reducer)
├── carritoReducer.test.js  # tests del carrito
├── CarritoContext.jsx      # contexto + hook useCarrito()
├── App.jsx                 # filtros, buscador y grilla
└── components/
    ├── ProductoCard.jsx    # tarjeta de producto
    └── Carrito.jsx         # panel lateral del carrito
```

## 📚 Qué aprendí

- Separar la lógica (reducer) de la interfaz para poder testearla.
- Compartir estado global sin librerías externas usando Context.
- Guardar el estado en el navegador de forma segura con `try/catch`.

---
Hecho por [Gabriel V](https://github.com/bravo234)
