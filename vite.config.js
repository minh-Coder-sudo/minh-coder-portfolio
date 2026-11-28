import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // GitHub Pages hosts project sites below the repository name. Local and
  // other static deployments keep the app at the domain root.
  base: process.env.GITHUB_ACTIONS ? "/minh-coder-portfolio/" : "/",
});
