import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // server: {
  //   proxy: {
  //     '': {
  //       // target: "http://localhost:5002",
  //       target: "https://node-js-mfxg.onrender.com/",
  //       // changeOrigin: true,
  //     }
  //   }
  // }
})
