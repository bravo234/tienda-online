import { useCarrito } from "../CarritoContext.jsx";
import { formatoPrecio } from "../productos.js";

export default function ProductoCard({ producto }) {
  const { items, agregar } = useCarrito();

  // ¿Cuántas unidades de este producto hay ya en el carrito?
  const enCarrito = items.find((i) => i.producto.id === producto.id)?.cantidad ?? 0;
  const agotado = enCarrito >= producto.stock;

  return (
    <article className="producto">
      <div className="producto__imagen" style={{ background: producto.color }} aria-hidden="true">
        {producto.emoji}
      </div>
      <div className="producto__info">
        <span className="producto__categoria">{producto.categoria}</span>
        <h2>{producto.nombre}</h2>
        <p className="producto__precio">{formatoPrecio(producto.precio)}</p>
        <p className="producto__stock">
          {agotado ? "Sin más stock disponible" : `${producto.stock - enCarrito} disponibles`}
        </p>
        <button className="btn" onClick={() => agregar(producto)} disabled={agotado}>
          {enCarrito > 0 ? `Agregar otro (${enCarrito})` : "Agregar al carrito"}
        </button>
      </div>
    </article>
  );
}
