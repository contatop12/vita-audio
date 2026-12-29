import { useSyncExternalStore } from "react"
import {
  PROMO_DATE_PLACEHOLDER,
  PROMO_OFFER,
  promoDateScript,
  promoDeadline,
  tomorrowInSaoPaulo,
} from "../constants/promo"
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

const noSubscription = () => () => {}

/**
 * Data da oferta. O HTML sai do build sem ela: na hidratação vale o marcador e,
 * logo em seguida, a data calculada no browser.
 */
function usePromoDate(read: () => string | null): string | null {
  return useSyncExternalStore(noSubscription, read, () => PROMO_DATE_PLACEHOLDER)
}

/** O texto já vem preenchido por `PromoDateScript`, daí o `suppressHydrationWarning`. */
function PromoDate({ children }: { children: string }) {
  return (
    <span data-promo-date suppressHydrationWarning>
      {children}
    </span>
  )
}

/** Só existe no HTML do build; sai assim que o React assume a data. */
function PromoDateScript({ date, validUntil }: { date: string; validUntil: string | null }) {
  if (date !== PROMO_DATE_PLACEHOLDER) return null
  return <script dangerouslySetInnerHTML={{ __html: promoDateScript(validUntil) }} />
}

function OfferBar({ ctaMode }: { ctaMode: CtaMode }) {
  const deadline = usePromoDate(promoDeadline)
  if (!deadline) return null

  const prefix = (
    <>
        Até <PromoDate>{deadline}</PromoDate>
        {" · "}
    </>
  )

  return (
    <>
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
      <PromoDateScript date={deadline} validUntil={PROMO_OFFER.validUntil} />
    </>
  )
}

function ClassicBar({ ctaMode }: { ctaMode: CtaMode }) {
  const tomorrow = usePromoDate(tomorrowInSaoPaulo) ?? ""

  return (
    <>
      <div className="sticky top-0 z-[1000] bg-vita-blue py-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
        <div className={`${container} text-center`}>
          <p className="text-sm font-semibold leading-snug text-white md:text-base">
            ⏰ SÓ ATÉ AMANHÃ (<PromoDate>{tomorrow}</PromoDate>
            {"): Ganhe consulta gratuita e até 45% de desconto nos aparelhos auditivos. "}
            <AgendeAgora ctaMode={ctaMode} />
          </p>
        </div>
      </div>
      <PromoDateScript date={tomorrow} validUntil={null} />
    </>
  )
}

export function Section01TopBar({ ctaMode = "form", variant = "classic" }: Props) {
  return variant === "offer" ? <OfferBar ctaMode={ctaMode} /> : <ClassicBar ctaMode={ctaMode} />
}
