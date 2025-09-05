import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  
  // Base URL para GitHub Pages
  base: '/',
  
  // Configurações de CSP para desenvolvimento
  define: {
    __APP_VERSION__: '"1.0.0"',
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
  
  // Configurações de performance
  optimizeDeps: {
    include: ['react', 'react-dom'],
    exclude: ['lucide-react'],
  },

  // Configurações de build para produção
  build: {
    // Configurações de output
    outDir: 'dist',
    assetsDir: 'assets',
    
    // Otimizações de bundle
    minify: 'terser',
    
    // Configurações de chunks para better caching
    rollupOptions: {
      output: {
        manualChunks: {
          // Vendor chunk para bibliotecas externas
          vendor: ['react', 'react-dom'],
          // UI components chunk
          ui: ['lucide-react'],
        },
        // Melhor nomeação de arquivos para cache
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name?.split('.') || [];
          const extType = info[info.length - 1];
          
          if (/\.(png|jpe?g|svg|gif|tiff|bmp|ico)$/i.test(assetInfo.name || '')) {
            return `assets/images/[name]-[hash].${extType}`;
          }
          if (/\.(css)$/i.test(assetInfo.name || '')) {
            return `assets/css/[name]-[hash].${extType}`;
          }
          if (/\.(woff2?|eot|ttf|otf)$/i.test(assetInfo.name || '')) {
            return `assets/fonts/[name]-[hash].${extType}`;
          }
          return `assets/[name]-[hash].${extType}`;
        },
      },
    },
    
    // Configurações de tamanho de chunk
    chunkSizeWarningLimit: 1000,
    
    // Source maps para debug em produção (pode ser desabilitado)
    sourcemap: false,
  },

  // Preview server configuration
  preview: {
    port: 4173,
    host: true,
  },

  // Development server configuration
  server: {
    port: 5173,
    host: true,
    open: false,
    // Security headers para desenvolvimento
    headers: {
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-eval' 'unsafe-inline' 'strict-dynamic'; script-src-elem 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https://wa.me https://www.instagram.com https://linkedin.com; connect-src 'self' https://wa.me https://www.instagram.com https://linkedin.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests"
    },
  },

  // CSS preprocessor options
  css: {
    devSourcemap: true,
  },

  // Environment variables prefix
  envPrefix: 'VITE_',

  // Assets handling
  assetsInclude: ['**/*.jpg', '**/*.jpeg', '**/*.png', '**/*.svg', '**/*.gif', '**/*.webp'],


});
