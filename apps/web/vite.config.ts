import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import legacy from "@vitejs/plugin-legacy";

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  console.log(command);
  const env = loadEnv(mode, process.cwd(), "");
  return {
    plugins: [react(), legacy({ polyfills: false }), svgr()],
    server: {
      host: "0.0.0.0",
      port: 5001,
    },
    define: {
      "process.env.GOOGLE_MAPS_API_KEY": JSON.stringify(
        env.GOOGLE_MAPS_API_KEY
      ),
    },
    resolve: {
      alias: {
        src: "/src",
        components: "/src/components",
        pages: "/src/pages",
        routes: "/src/routes",
        assets: "/src/assets",
        stores: "/src/stores",
        utils: "/src/utils",
        types: "/src/types",
        theme: "/src/theme",
        services: "/src/services",
      },
    },
  };
});
