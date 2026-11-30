import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

const ASSET_POINTER_SUFFIX = ".asset.json";

/** Sub-path the site is served from, e.g. "/eunchan/" on GitHub Pages. "/" everywhere else. */
function resolveBasePath(): string {
  const raw = process.env.BASE_PATH ?? "/";
  const withLeading = raw.startsWith("/") ? raw : `/${raw}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

/** Image pointers store root-relative URLs; prefix them when the site lives under a sub-path. */
function assetPointerBase(basePath: string): Plugin {
  return {
    name: "asset-pointer-base",
    enforce: "pre",
    transform(code, id) {
      if (basePath === "/" || !id.split("?")[0].endsWith(ASSET_POINTER_SUFFIX)) return null;
      const pointer = JSON.parse(code);
      if (typeof pointer.url !== "string" || !pointer.url.startsWith("/")) return null;
      return { code: JSON.stringify({ ...pointer, url: basePath + pointer.url.slice(1) }), map: null };
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const basePath = resolveBasePath();
  return {
    base: basePath,
    server: {
      host: "::",
      port: 8080,
      hmr: {
        overlay: false,
      },
    },
    plugins: [assetPointerBase(basePath), react(), mode === "development" && componentTagger()].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
