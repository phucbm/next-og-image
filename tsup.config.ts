import {defineConfig} from "tsup";

export default defineConfig({
    entry: {
        index: "src/index.ts",
        renderOgImage: "src/renderOgImage.ts",
        generatePageMetadata: "src/generatePageMetadata.ts",
        DefaultOgImage: "src/DefaultOgImage.tsx",
    },
    format: ["esm", "cjs"],
    dts: true,
    splitting: false,
    sourcemap: true,
    clean: true,
    target: "es2022",
    platform: "node", // still OK for edge-compatible code; it's just TS->JS bundling
    external: [
        // Next virtual / runtime deps – don't bundle these
        "server-only",
        "next/og",
        "next/server",
        // keep React out of bundle too
        "react",
        "react/jsx-runtime",
    ],
});
