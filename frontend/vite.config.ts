import path from "path"; // <-- Make sure this is here!
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [["babel-plugin-react-compiler"]],
      },
    }),
    tailwindcss(),
  ],
  // 👇 MAKE SURE THIS RESOLVE BLOCK IS HERE 👇
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});