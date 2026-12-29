import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

const ASSET_POINTER_SUFFIX = ".asset.json";

/** Sub-path the site is served from, e.g. "/eunchan/" on GitHub Pages. "/" everywhere else. */
function resolveBasePath(): string {
  const raw = process.env.BASE_PATH ?? "/";
  const withLeading = raw.startsWith("/") ? raw : `/${raw}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

/** Ships only the URL of each image pointer, under the sub-path when the site has one. */
function assetPointerBase(basePath: string): Plugin {
  return {
    name: "asset-pointer-base",
    enforce: "pre",
    transform(code, id) {
      if (!id.split("?")[0].endsWith(ASSET_POINTER_SUFFIX)) return null;
      const pointer = JSON.parse(code);
      if (typeof pointer.url !== "string" || !pointer.url.startsWith("/")) return null;
      return { code: JSON.stringify({ url: basePath + pointer.url.slice(1) }), map: null };
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => {
  const basePath = resolveBasePath();
  return {
    base: basePath,
    build: { manifest: !isSsrBuild, copyPublicDir: !isSsrBuild },
    server: { port: 8080, strictPort: true },
    plugins: [assetPointerBase(basePath), react()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
