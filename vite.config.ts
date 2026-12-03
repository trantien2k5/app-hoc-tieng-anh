import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { handleAiRequest } from './server/aiRouter.mjs';

function aiGatewayPlugin() {
  return {
    name: 'toeic-ai-gateway',
    configureServer(server) {
      server.middlewares.use('/api/ai', async (req, res) => {
        await handleAiRequest(req, res);
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), aiGatewayPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'lucide-react'],
          'toeic-data': [
            './src/data/toeicQuestions.ts',
            './src/data/vocab8020.ts',
            './src/data/coreLessons.ts',
          ],
        },
      },
    },
  },
  server: {
    port: 5173,
    host: true,
  },
});
