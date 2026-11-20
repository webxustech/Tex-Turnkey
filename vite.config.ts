import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import { ViteImageOptimizer } from "vite-plugin-image-optimizer";

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    tailwindcss(),
    TanStackRouterVite({
      autoCodeSplitting: true,
    }),
    react(),
    ViteImageOptimizer({
      webp: {
        quality: 75,
      },
      jpeg: {
        quality: 75,
      },
      png: {
        quality: 80,
      },
    }),
  ],
  build: {
    target: "es2020",
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules")) {
            if (id.includes("react-dom") || id.includes("/react/")) {
              return "vendor-react";
            }
            if (id.includes("motion") || id.includes("framer-motion")) {
              return "vendor-motion";
            }
            if (id.includes("@tanstack")) {
              return "vendor-tanstack";
            }
            if (id.includes("gsap")) {
              return "vendor-gsap";
            }
            if (id.includes("lucide-react") || id.includes("@heroicons")) {
              return "vendor-icons";
            }
            if (id.includes("recharts")) {
              return "vendor-charts";
            }
          }
        },
      },
    },
  },
  server: {
    fs: {
      allow: ["/Applications/MAMP/htdocs/Tex & Turnkey"],
    },
    proxy: {
      "/api": {
        target: "http://localhost:8888/Tex%20&%20Turnkey",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
