import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import { createApp } from "./App"
import { normalizePathname } from "./constants/paths"
import "./index.css"

const root = document.getElementById("root")!
const App = createApp(window.location.pathname)
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// As landing pages chegam com o HTML pronto (`scripts/prerender.mjs`) e só são
// hidratadas. Os demais caminhos (/obrigado, /whatsapp, desconhecidos) recebem o
// index.html vazio e montam no browser, como antes.
if (root.dataset.prerendered === normalizePathname(window.location.pathname)) {
  hydrateRoot(root, app)
} else {
  root.replaceChildren()
  createRoot(root).render(app)
}
