import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// singlefile -> dist/index.html is fully self-contained (needed for Streamlit)
export default defineConfig({ plugins: [react(), viteSingleFile()] });
