
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/3D-Portfolio-Generator-An-Interactive-Portfolio-Website-Builder/',
  server: {
    host: true
  }
});
