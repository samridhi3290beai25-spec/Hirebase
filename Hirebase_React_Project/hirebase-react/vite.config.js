import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite is the tool that runs our React app (npm run dev) and builds it (npm run build)
export default defineConfig({
  plugins: [react()],
});
