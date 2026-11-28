// Builds the hosted prototype into prototype/dist: node prototype/build.mjs
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const out = join(here, "dist");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

await build({
  entryPoints: [join(here, "main.tsx")],
  outfile: join(out, "app.js"),
  bundle: true,
  minify: true,
  format: "iife",
  target: ["es2020"],
  jsx: "automatic",
  tsconfig: join(root, "tsconfig.json"),
  alias: {
    "next/link": join(here, "shims/next-link.tsx"),
    "next/image": join(here, "shims/next-image.tsx"),
    "next/navigation": join(here, "shims/next-navigation.ts"),
  },
  define: {
    "process.env.NODE_ENV": '"production"',
    "process.env.NEXT_PUBLIC_SITE_URL": '"https://wraec.com"',
  },
  legalComments: "none",
  logLevel: "warning",
});

execFileSync("npx", ["@tailwindcss/cli", "-i", join(here, "styles.css"), "-o", join(out, "app.css"), "--minify"], {
  cwd: root,
  stdio: "inherit",
});

cpSync(join(root, "public", "media"), join(out, "media"), { recursive: true });

writeFileSync(
  join(out, "index.html"),
  `<title>Wræc Prototype</title>
<meta name="description" content="Interactive prototype of the Wræc website: The Rack, product stages, collections, bag and client services.">
<meta name="theme-color" content="#0d0c0b">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Jost:wght@300;400;500&display=swap">
<link rel="stylesheet" href="app.css">
<div id="root"></div>
<script src="app.js"></script>
`,
);
console.log("Prototype built in prototype/dist");
