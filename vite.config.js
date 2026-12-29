import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: { port: 3000 },
  // Same output folder that Create React App used
  build: { outDir: 'build' },
  test: { environment: 'jsdom', globals: true },
});
