import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // GitHub Pages e BASE_PATH=/TBBDO/ thake, nijer computer e "/".
  base: process.env.BASE_PATH || "/",
  plugins: [react(), tailwindcss()],
  server: {
    port: 5180,
    // Backend ready hole /api request gulo ekhane jabe.
    proxy: { "/api": "http://localhost:5000" },
  },
});
