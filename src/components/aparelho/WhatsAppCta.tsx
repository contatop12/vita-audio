import { useRef, type ReactNode } from "react"
import { WHATSAPP_LANDING_URL } from "../../constants/site"
import { useHideWhatsAppFloat } from "../../hooks/useHideWhatsAppFloat"

const ctaClass =
  "inline-flex w-full items-center justify-center rounded-[14px] bg-vita-blue px-8 py-4 text-center text-base font-semibold text-white " +
  "shadow-[0_8px_28px_rgba(0,109,196,0.28)] transition hover:bg-vita-blue-dark " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vita-blue sm:w-auto"

type WhatsAppCtaProps = {
  children?: ReactNode
  className?: string
}

/**
 * Botão de agendamento dos blocos de `/aparelho-auditivo` abaixo da primeira
 * dobra. É um link direto para o WhatsApp, com o mesmo número e a mesma mensagem
 * dos demais CTAs do site — é esse `href` com `wa.me` que o GTM usa para medir a
 * conversão, então não troque por `onClick` nem por `window.open`.
 */
export function WhatsAppCta({ children = "Agendar pelo WhatsApp", className = "" }: WhatsAppCtaProps) {
  const ref = useRef<HTMLAnchorElement>(null)
  useHideWhatsAppFloat(ref)

  return (
    <a
      ref={ref}
      href={WHATSAPP_LANDING_URL}
      target="_blank"
      rel="noreferrer"
      className={`${ctaClass} ${className}`}
    >
      {children}
    </a>
  )
}
