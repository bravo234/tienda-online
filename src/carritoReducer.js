// =========================================================
// REDUCER DEL CARRITO
// Un "reducer" es una función pura: recibe el estado actual y una acción,
// y devuelve el NUEVO estado (sin modificar el anterior).
// Al ser pura, es muy fácil de testear (ver carritoReducer.test.js).
// =========================================================

export const estadoInicial = { items: [] }; // items: [{ producto, cantidad }]

export function carritoReducer(estado, accion) {
  switch (accion.tipo) {
    case "AGREGAR": {
      const { producto } = accion;
      const existente = estado.items.find((i) => i.producto.id === producto.id);

      if (existente) {
        // No dejamos agregar más unidades que el stock disponible
        if (existente.cantidad >= producto.stock) return estado;
        return {
          items: estado.items.map((i) =>
            i.producto.id === producto.id ? { ...i, cantidad: i.cantidad + 1 } : i
          ),
        };
      }
      return { items: [...estado.items, { producto, cantidad: 1 }] };
    }

    case "QUITAR_UNO":
      return {
        items: estado.items
          .map((i) => (i.producto.id === accion.id ? { ...i, cantidad: i.cantidad - 1 } : i))
          .filter((i) => i.cantidad > 0), // si llega a 0, lo sacamos del carrito
      };

    case "ELIMINAR":
      return { items: estado.items.filter((i) => i.producto.id !== accion.id) };

    case "VACIAR":
      return estadoInicial;

    default:
      return estado;
  }
}

// Funciones para calcular totales a partir del estado
export const totalUnidades = (estado) => estado.items.reduce((suma, i) => suma + i.cantidad, 0);

export const totalPrecio = (estado) =>
  estado.items.reduce((suma, i) => suma + i.producto.precio * i.cantidad, 0);
