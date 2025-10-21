import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Separate React and React DOM
          'react-vendor': ['react', 'react-dom'],
          // Separate animation libraries
          'motion-vendor': ['motion'],
          // Separate syntax highlighter (lightweight prism-react-renderer)
          'syntax-highlighter': ['prism-react-renderer'],
          // Separate lucide icons
          'lucide-vendor': ['lucide-react'],
        },
      },
    },
  },
});
