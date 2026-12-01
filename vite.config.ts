import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Project site: https://surya-reddy21.github.io/Portfolio/
export default defineConfig({
  base: '/Portfolio/',
  plugins: [react()],
});
