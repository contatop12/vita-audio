import { PROMO_OFFER, promoDeadline, tomorrowInSaoPaulo } from "../constants/promo"
import { WHATSAPP_LANDING_URL } from "../constants/site"
import { container } from "../vita-tw"
import { openWhatsAppLeadPopup } from "../utils/whatsappLeadPopup"

type CtaMode = "form" | "whatsapp"

type Props = {
  ctaMode?: CtaMode
  /**
   * `"offer"`: faixa compacta de `/aparelho-auditivo`, com texto próprio para
   * mobile (oferta em `constants/promo.ts`). `"classic"` é a faixa das demais rotas.
   */
  variant?: "classic" | "offer"
}

const linkClass =
  "underline decoration-white/75 underline-offset-2 transition hover:text-vita-orange"

function AgendeAgora({ ctaMode }: { ctaMode: CtaMode }) {
  return ctaMode === "whatsapp" ? (
    <a href={WHATSAPP_LANDING_URL} target="_blank" rel="noreferrer" className={linkClass}>
      {PROMO_OFFER.cta}
    </a>
  ) : (
    <button type="button" onClick={openWhatsAppLeadPopup} className={linkClass}>
      {PROMO_OFFER.cta}
    </button>
  )
}

function OfferBar({ ctaMode }: { ctaMode: CtaMode }) {
  const deadline = promoDeadline()
  if (!deadline) return null

  const prefix = `Até ${deadline} · `

  return (
    <div className="sticky top-0 z-[1000] bg-vita-blue py-2 shadow-[0_2px_8px_rgba(0,0,0,0.15)] md:py-2.5">
      <p
        className={`${container} text-[13px] font-semibold leading-snug text-white md:text-center md:text-base`}
      >
        <span className="md:hidden">
          {prefix}
          {PROMO_OFFER.mobile}
        </span>
        <span className="hidden md:inline">
          {prefix}
          {PROMO_OFFER.desktop} <AgendeAgora ctaMode={ctaMode} />
        </span>
      </p>
    </div>
  )
}

export function Section01TopBar({ ctaMode = "form", variant = "classic" }: Props) {
  if (variant === "offer") return <OfferBar ctaMode={ctaMode} />

  return (
    <div className="sticky top-0 z-[1000] bg-vita-blue py-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
      <div className={`${container} text-center`}>
        <p className="text-sm font-semibold leading-snug text-white md:text-base">
          {`⏰ SÓ ATÉ AMANHÃ (${tomorrowInSaoPaulo()}): Ganhe consulta gratuita e até 45% de desconto nos aparelhos auditivos. `}
          <AgendeAgora ctaMode={ctaMode} />
        </p>
      </div>
    </div>
  )
}
