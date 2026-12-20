// =========================================================
// CONTEXTO DEL CARRITO
// Context permite compartir datos con TODOS los componentes sin pasarlos
// por props uno por uno ("prop drilling").
// =========================================================
import { createContext, useContext, useEffect, useReducer } from "react";
import { carritoReducer, estadoInicial, totalPrecio, totalUnidades } from "./carritoReducer.js";

const CarritoContext = createContext(null);
const CLAVE_STORAGE = "tienda-carrito";

// Lee el carrito guardado en el navegador (si existe)
function cargarCarrito() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_STORAGE)) ?? estadoInicial;
  } catch {
    return estadoInicial;
  }
}

export function CarritoProvider({ children }) {
  // El tercer argumento de useReducer calcula el estado inicial una sola vez
  const [estado, dispatch] = useReducer(carritoReducer, undefined, cargarCarrito);

  // Cada vez que cambia el carrito, lo guardamos en localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_STORAGE, JSON.stringify(estado));
    } catch {
      /* si el navegador bloquea el almacenamiento, seguimos sin guardar */
    }
  }, [estado]);

  const valor = {
    items: estado.items,
    unidades: totalUnidades(estado),
    total: totalPrecio(estado),
    agregar: (producto) => dispatch({ tipo: "AGREGAR", producto }),
    quitarUno: (id) => dispatch({ tipo: "QUITAR_UNO", id }),
    eliminar: (id) => dispatch({ tipo: "ELIMINAR", id }),
    vaciar: () => dispatch({ tipo: "VACIAR" }),
  };

  return <CarritoContext.Provider value={valor}>{children}</CarritoContext.Provider>;
}

// Hook personalizado: en vez de useContext(CarritoContext) escribimos useCarrito()
export function useCarrito() {
  const contexto = useContext(CarritoContext);
  if (!contexto) throw new Error("useCarrito debe usarse dentro de <CarritoProvider>");
  return contexto;
}
