
import { build } from "esbuild";

await build({
  entryPoints: ["electron/main.cjs"],

  bundle: true,

  platform: "node",

  format: "cjs",

  external: ["electron"],

  outfile: "dist-electron/main.cjs",

  sourcemap: true
});

console.log("Electron main process bundled successfully!");
