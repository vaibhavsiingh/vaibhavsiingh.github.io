import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    base: "/",
    build: {
        rollupOptions: {
            // the blog is a second page with its own entry, so it doesn't load the 3D/physics code
            input: { main: "index.html", blog: "blog/index.html" },
        },
    },
});
