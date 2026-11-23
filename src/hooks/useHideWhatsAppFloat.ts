import { useEffect, type RefObject } from "react"

/**
 * Atributo que o hook mantém no <html> enquanto algum botão de agendamento (ou
 * outro bloco clicável marcado com o hook) está na tela. Nas larguras em que o
 * WhatsApp flutuante fica por cima da coluna de conteúdo, o CSS o esconde
 * enquanto isso (ver `index.css`): ali ele cobriria o botão ou o link ao lado.
 * O `index.html` liga o atributo antes de o React montar em `/aparelho-auditivo`,
 * para o flutuante não piscar no carregamento.
 */
const ATTR = "data-page-cta-visible"

/** Elementos observados que estão na tela agora, somando todos os blocos. */
const visible = new Set<Element>()
/** Elementos observados que ainda não receberam a primeira leitura. */
const pending = new Set<Element>()

function sync() {
  const root = document.documentElement
  if (visible.size > 0) root.setAttribute(ATTR, "")
  // Só desliga quando todos já responderam: antes disso, vale o estado inicial.
  else if (pending.size === 0) root.removeAttribute(ATTR)
}

/** Esconde o WhatsApp flutuante enquanto `ref` estiver na tela. */
export function useHideWhatsAppFloat(ref: RefObject<Element | null>) {
  useEffect(() => {
    const element = ref.current
    if (!element || !("IntersectionObserver" in window)) {
      sync()
      return
    }

    pending.add(element)
    const observer = new IntersectionObserver(([entry]) => {
      pending.delete(element)
      if (entry.isIntersecting) visible.add(element)
      else visible.delete(element)
      sync()
    })
    observer.observe(element)

    return () => {
      observer.disconnect()
      pending.delete(element)
      visible.delete(element)
      sync()
    }
  }, [ref])
}
