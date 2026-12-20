import { useEffect, useState } from "react";
import { useCarrito } from "../CarritoContext.jsx";
import { formatoPrecio } from "../productos.js";

// Panel lateral del carrito
export default function Carrito({ abierto, onCerrar }) {
  const { items, total, agregar, quitarUno, eliminar, vaciar } = useCarrito();
  const [compraLista, setCompraLista] = useState(false);

  // Cerrar con la tecla Escape (accesibilidad)
  useEffect(() => {
    const alPresionar = (e) => e.key === "Escape" && onCerrar();
    if (abierto) window.addEventListener("keydown", alPresionar);
    return () => window.removeEventListener("keydown", alPresionar);
  }, [abierto, onCerrar]);

  function finalizarCompra() {
    // Simulación: en una app real aquí iría la pasarela de pago
    vaciar();
    setCompraLista(true);
  }

  function cerrar() {
    setCompraLista(false);
    onCerrar();
  }

  return (
    <>
      <div className={`fondo ${abierto ? "visible" : ""}`} onClick={cerrar} />
      <aside className={`carrito ${abierto ? "abierto" : ""}`} aria-label="Carrito de compras" aria-hidden={!abierto}>
        <div className="carrito__cabecera">
          <h2>Tu carrito</h2>
          <button className="cerrar" onClick={cerrar} aria-label="Cerrar carrito">✕</button>
        </div>

        {compraLista ? (
          <div className="carrito__mensaje">
            <p className="grande">🎉</p>
            <p><strong>¡Gracias por tu compra!</strong></p>
            <p>Esto es una demo, no se realizó ningún cobro.</p>
          </div>
        ) : items.length === 0 ? (
          <div className="carrito__mensaje">
            <p className="grande">🛒</p>
            <p>Tu carrito está vacío.</p>
          </div>
        ) : (
          <>
            <ul className="carrito__lista">
              {items.map(({ producto, cantidad }) => (
                <li key={producto.id} className="item">
                  <span className="item__emoji" style={{ background: producto.color }}>{producto.emoji}</span>
                  <div className="item__info">
                    <strong>{producto.nombre}</strong>
                    <span>{formatoPrecio(producto.precio * cantidad)}</span>
                    <div className="cantidad">
                      <button onClick={() => quitarUno(producto.id)} aria-label={`Quitar un ${producto.nombre}`}>−</button>
                      <span aria-live="polite">{cantidad}</span>
                      <button onClick={() => agregar(producto)} disabled={cantidad >= producto.stock} aria-label={`Agregar un ${producto.nombre}`}>+</button>
                    </div>
                  </div>
                  <button className="item__eliminar" onClick={() => eliminar(producto.id)} aria-label={`Eliminar ${producto.nombre}`}>🗑️</button>
                </li>
              ))}
            </ul>
            <div className="carrito__pie">
              <div className="total">
                <span>Total</span>
                <strong>{formatoPrecio(total)}</strong>
              </div>
              <button className="btn" onClick={finalizarCompra}>Finalizar compra</button>
              <button className="btn-texto" onClick={vaciar}>Vaciar carrito</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
