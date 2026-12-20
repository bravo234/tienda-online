// Tests del reducer con el test runner de Node. Ejecuta: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { carritoReducer, estadoInicial, totalPrecio, totalUnidades } from "./carritoReducer.js";

const teclado = { id: 1, nombre: "Teclado", precio: 10000, stock: 2 };
const mouse = { id: 2, nombre: "Mouse", precio: 5000, stock: 10 };

test("agrega un producto nuevo con cantidad 1", () => {
  const estado = carritoReducer(estadoInicial, { tipo: "AGREGAR", producto: teclado });
  assert.equal(estado.items.length, 1);
  assert.equal(estado.items[0].cantidad, 1);
});

test("suma cantidad si el producto ya está en el carrito", () => {
  let estado = carritoReducer(estadoInicial, { tipo: "AGREGAR", producto: mouse });
  estado = carritoReducer(estado, { tipo: "AGREGAR", producto: mouse });
  assert.equal(estado.items[0].cantidad, 2);
});

test("no supera el stock disponible", () => {
  let estado = estadoInicial;
  for (let i = 0; i < 5; i++) estado = carritoReducer(estado, { tipo: "AGREGAR", producto: teclado });
  assert.equal(estado.items[0].cantidad, 2); // stock = 2
});

test("quitar uno elimina el producto cuando llega a 0", () => {
  let estado = carritoReducer(estadoInicial, { tipo: "AGREGAR", producto: mouse });
  estado = carritoReducer(estado, { tipo: "QUITAR_UNO", id: mouse.id });
  assert.equal(estado.items.length, 0);
});

test("calcula totales correctamente", () => {
  let estado = carritoReducer(estadoInicial, { tipo: "AGREGAR", producto: teclado });
  estado = carritoReducer(estado, { tipo: "AGREGAR", producto: mouse });
  estado = carritoReducer(estado, { tipo: "AGREGAR", producto: mouse });
  assert.equal(totalUnidades(estado), 3);
  assert.equal(totalPrecio(estado), 20000);
});

test("no modifica el estado anterior (inmutabilidad)", () => {
  const antes = carritoReducer(estadoInicial, { tipo: "AGREGAR", producto: mouse });
  const copia = structuredClone(antes);
  carritoReducer(antes, { tipo: "AGREGAR", producto: mouse });
  assert.deepEqual(antes, copia);
});
