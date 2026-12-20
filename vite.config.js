import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // "base" debe ser el nombre del repositorio para que funcione en GitHub Pages:
  // https://bravo234.github.io/tienda-online/
  base: "/tienda-online/",
});
