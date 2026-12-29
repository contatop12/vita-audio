import { StrictMode } from "react"
import { prerender } from "react-dom/static"
import { createApp } from "./App"
import { LEGAL_ROUTES, ROUTES } from "./constants/paths"
import { LEGAL_SEO, PAGE_SEO, type PageSeo } from "./constants/seo"

/** Entrada do build que gera o HTML de cada rota. Ver `scripts/prerender.mjs`. */
const routes: { path: string; seo: PageSeo }[] = [
  ...(Object.keys(ROUTES) as (keyof typeof ROUTES)[]).map((key) => ({
    path: ROUTES[key],
    seo: PAGE_SEO[key],
  })),
  ...(Object.keys(LEGAL_ROUTES) as (keyof typeof LEGAL_ROUTES)[]).map((key) => ({
    path: LEGAL_ROUTES[key],
    seo: LEGAL_SEO[key],
  })),
]

async function renderRoute(path: string): Promise<string> {
  const App = createApp(path)
  const errors: unknown[] = []
  const { prelude } = await prerender(
    <StrictMode>
      <App />
    </StrictMode>,
    {
      // Página inteira no lugar, sem trechos adiados que dependam de script.
      progressiveChunkSize: Number.POSITIVE_INFINITY,
      onError(error) {
        errors.push(error)
      },
    },
  )
  const html = await new Response(prelude).text()
  // Dentro do Suspense o React trocaria a página pelo fallback e seguiria em
  // frente. Aqui o build tem de parar.
  if (errors.length > 0) throw new Error(`Falha ao gerar ${path}`, { cause: errors[0] })
  // O React sugere preload de imagens; o da primeira dobra já está no index.html,
  // escolhido por rota e largura de tela.
  return html.replace(/<link rel="preload" as="image"[^>]*>/g, "")
}

export async function renderAll() {
  return Promise.all(
    routes.map(async (route) => ({ ...route, html: await renderRoute(route.path) })),
  )
}
