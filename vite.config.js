import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  // Rutas relativas para que funcione en GitHub Pages
  base: "./",
  build: {
    rollupOptions: {
      // Proyecto multipágina: añade aquí cada HTML nuevo
      input: {
        main: resolve(__dirname, "index.html"),
        // about: resolve(__dirname, "about.html"),
      },
    },
  },
});
