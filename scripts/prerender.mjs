/**
 * Gera um HTML por rota em `dist/`, com o conteúdo da página já montado.
 *
 * Sem isto o servidor entrega um <div id="root"> vazio e a primeira dobra só é
 * pintada depois de baixar e executar todo o JavaScript, mesmo com a imagem do
 * hero já carregada. O React depois hidrata esse HTML (ver `src/main.tsx`).
 *
 * `dist/audiometria.html` é servido pela Cloudflare em `/audiometria`. O
 * `dist/index.html` continua vazio, para os caminhos que não têm página própria.
 */
import { readFile, rm, writeFile } from "node:fs/promises"
import { fileURLToPath, pathToFileURL } from "node:url"
import path from "node:path"
import react from "@vitejs/plugin-react"
import { build } from "vite"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dist = path.join(root, "dist")
const serverDir = path.join(root, "node_modules/.prerender")

await build({
  root,
  configFile: false,
  logLevel: "warn",
  plugins: [react()],
  build: { ssr: "src/entry-server.tsx", outDir: serverDir, emptyOutDir: true, copyPublicDir: false },
})

const { renderAll } = await import(pathToFileURL(path.join(serverDir, "entry-server.js")).href)
const template = await readFile(path.join(dist, "index.html"), "utf8")

const escapeHtml = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;")

/** Troca um trecho que tem de existir uma única vez; senão o build falha. */
function replaceOnce(html, pattern, replacement) {
  const count = html.match(new RegExp(pattern, "g"))?.length ?? 0
  if (count !== 1) throw new Error(`prerender: esperava 1 ocorrência de ${pattern}, achei ${count}`)
  return html.replace(pattern, () => replacement)
}

const pages = await renderAll()
for (const { path: route, seo, html } of pages) {
  let page = replaceOnce(template, /<title>[^<]*<\/title>/, `<title>${escapeHtml(seo.title)}</title>`)
  page = replaceOnce(
    page,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`,
  )
  page = replaceOnce(
    page,
    /<div id="root"><\/div>/,
    `<div id="root" data-prerendered="${route}">${html}</div>`,
  )
  await writeFile(path.join(dist, `${route.slice(1)}.html`), page)
}

await rm(serverDir, { recursive: true, force: true })
console.log(`prerender: ${pages.length} rotas em dist/`)
