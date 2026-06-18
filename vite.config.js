import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base:'/React-JS-Project-Todo-App-With-Api-And-LocalStorage/',
  plugins: [react()],
})
