import { useMemo, useState } from "react";
import { productos, categorias } from "./productos.js";
import { useCarrito } from "./CarritoContext.jsx";
import ProductoCard from "./components/ProductoCard.jsx";
import Carrito from "./components/Carrito.jsx";

const ORDENES = {
  relevancia: () => 0,
  "precio-asc": (a, b) => a.precio - b.precio,
  "precio-desc": (a, b) => b.precio - a.precio,
  nombre: (a, b) => a.nombre.localeCompare(b.nombre),
};

export default function App() {
  const { unidades } = useCarrito();
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [orden, setOrden] = useState("relevancia");
  const [carritoAbierto, setCarritoAbierto] = useState(false);

  // useMemo: solo recalcula la lista cuando cambian los filtros
  const visibles = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    return productos
      .filter((p) => categoria === "Todas" || p.categoria === categoria)
      .filter((p) => p.nombre.toLowerCase().includes(texto))
      .sort(ORDENES[orden]);
  }, [busqueda, categoria, orden]);

  return (
    <>
      <header className="header">
        <div className="contenedor header__fila">
          <h1 className="logo">🛍️ Tienda<span>Gabo</span></h1>
          <button className="btn-carrito" onClick={() => setCarritoAbierto(true)} aria-label={`Abrir carrito, ${unidades} productos`}>
            🛒 Carrito
            {unidades > 0 && <span className="burbuja">{unidades}</span>}
          </button>
        </div>
      </header>

      <main className="contenedor">
        <section className="filtros" aria-label="Filtros">
          <input
            type="search"
            placeholder="Buscar productos…"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            aria-label="Buscar productos"
          />
          <select value={orden} onChange={(e) => setOrden(e.target.value)} aria-label="Ordenar por">
            <option value="relevancia">Relevancia</option>
            <option value="precio-asc">Precio: menor a mayor</option>
            <option value="precio-desc">Precio: mayor a menor</option>
            <option value="nombre">Nombre A-Z</option>
          </select>
        </section>

        <nav className="categorias" aria-label="Categorías">
          {categorias.map((c) => (
            <button key={c} className={c === categoria ? "activa" : ""} aria-pressed={c === categoria} onClick={() => setCategoria(c)}>
              {c}
            </button>
          ))}
        </nav>

        <p className="resultado">{visibles.length} producto(s)</p>

        {visibles.length === 0 ? (
          <p className="vacio">No encontramos productos con esos filtros 😕</p>
        ) : (
          <section className="grilla">
            {visibles.map((p) => <ProductoCard key={p.id} producto={p} />)}
          </section>
        )}
      </main>

      <Carrito abierto={carritoAbierto} onCerrar={() => setCarritoAbierto(false)} />

      <footer className="footer">
        Proyecto de portafolio · Hecho por <a href="https://github.com/bravo234" target="_blank" rel="noopener">Gabriel V</a>
      </footer>
    </>
  );
}
