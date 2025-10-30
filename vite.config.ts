import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// REEMPLAZA 'nombre-de-tu-repositorio' con el nombre exacto de tu repositorio en GitHub
const repoName = 'react-pages'; 

export default defineConfig({
  base: `/${react-pages}/`, // <--- Aquí la configuración para GitHub Pages
  plugins: [react()],
});