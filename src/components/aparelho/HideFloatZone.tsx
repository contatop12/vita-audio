import { useRef, type ReactNode } from "react"
import { useHideWhatsAppFloat } from "../../hooks/useHideWhatsAppFloat"

/**
 * Envolve um bloco cheio de itens clicáveis que encostam na borda direita (as
 * perguntas do FAQ, por exemplo). Enquanto ele está na tela, o WhatsApp
 * flutuante sai de cena para não ficar por cima de nenhum item.
 */
export function HideFloatZone({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  useHideWhatsAppFloat(ref)

  return <div ref={ref}>{children}</div>
}
