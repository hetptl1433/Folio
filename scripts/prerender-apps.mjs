import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { createServer } from "vite";

const output = resolve("dist");
const index = await readFile(resolve(output, "index.html"), "utf8");
const template = index
  .replace(/<title>[^<]*<\/title>/, "")
  .replace(/<meta\s+(?:name|property)="(?:description|og:[^"]+|twitter:[^"]+)"[^>]*>/g, "");

const vite = await createServer({
  configFile: false,
  cacheDir: "node_modules/.vite-prerender",
  mode: "production",
  plugins: [react()],
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, watch: null, ws: false },
});

try {
  const { renderAppPages, renderSitemap } = await vite.ssrLoadModule("/scripts/app-pages.jsx");
  for (const { path, head, body } of renderAppPages()) {
    const directory = resolve(output, "." + path);
    const html = template
      .replace("</head>", () => head + "\n</head>")
      .replace('<div id="root"></div>', () => '<div id="root">' + body + "</div>");

    await mkdir(directory, { recursive: true });
    await writeFile(resolve(directory, "index.html"), html);
  }
  await writeFile(resolve(output, "sitemap.xml"), renderSitemap());
} finally {
  await vite.close();
}
