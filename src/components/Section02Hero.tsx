import { useEffect, useRef } from "react"
import { WHATSAPP_AVALIACAO_URL } from "../constants/site"
import { publicUrl } from "../utils/publicUrl"
import { openWhatsAppLeadPopup } from "../utils/whatsappLeadPopup"
import { GoogleReviewsLink } from "./shared/GoogleReviewsLink"

const PHOTO_SMALL = publicUrl("images/hero-fono-aparelho-560.webp")
const PHOTO_LARGE = publicUrl("images/hero-fono-aparelho-854.webp")

/**
 * Uma grade só para os dois layouts, para a foto existir uma única vez no DOM
 * (duas tags <img> baixariam a foto duas vezes).
 *
 * Mobile: logo em cima; título e retrato lado a lado; botão e avaliações embaixo.
 * Desktop: quatro colunas — margem, texto, e a foto ocupando as duas últimas até
 * a borda da tela. As colunas do meio somam os 1100px do `container`, então o
 * texto alinha com as seções de baixo sem depender de `100vw`.
 */
const sectionGrid =
  "grid grid-cols-[minmax(0,1fr)_44%] gap-x-3 overflow-hidden bg-[#edf4fb] px-6 pt-5 pb-7 " +
  "md:min-h-[clamp(520px,48vw,740px)] md:gap-x-0 md:bg-[#f4f8fc] md:p-0 " +
  "md:grid-cols-[minmax(1.5rem,1fr)_minmax(0,526px)_minmax(0,526px)_minmax(1.5rem,1fr)] " +
  "md:grid-rows-[minmax(2.5rem,1fr)_auto_auto_auto_minmax(2.5rem,1fr)]"

const ctaClass =
  "flex w-full items-center justify-center rounded-[14px] border-0 bg-vita-blue px-8 py-4 text-base font-semibold text-white cursor-pointer " +
  "shadow-[0_8px_28px_rgba(0,109,196,0.28)] transition hover:bg-vita-blue-dark " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vita-blue md:inline-flex md:w-auto"

/**
 * Marca no <html> que o botão e as avaliações do hero estão na tela. No mobile, o
 * CSS esconde o botão flutuante do WhatsApp enquanto isso (ver `index.css`): em
 * telas baixas ele ficaria por cima dos dois. O `index.html` já liga o atributo
 * antes de o React montar, para o flutuante não piscar no carregamento.
 */
const HERO_ACTIONS_VISIBLE_ATTR = "data-hero-actions-visible"

type Props = { ctaMode?: "form" | "whatsapp" }

export function Section02Hero({ ctaMode = "form" }: Props) {
  const actionsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = document.documentElement
    const actions = actionsRef.current
    if (!actions || !("IntersectionObserver" in window)) {
      root.removeAttribute(HERO_ACTIONS_VISIBLE_ATTR)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      root.toggleAttribute(HERO_ACTIONS_VISIBLE_ATTR, entry.isIntersecting)
    })
    observer.observe(actions)

    return () => {
      observer.disconnect()
      root.removeAttribute(HERO_ACTIONS_VISIBLE_ATTR)
    }
  }, [])

  return (
    <section className={sectionGrid}>
      <img
        src={publicUrl("images/vita-audio-logo-azul.svg")}
        alt="Vita Audio"
        width={613}
        height={145}
        decoding="async"
        className="col-span-2 col-start-1 row-start-1 mb-4 h-auto w-[150px] md:col-span-1 md:col-start-2 md:row-start-2 md:mb-7 md:w-[188px]"
      />

      <div className="col-start-1 row-start-2 self-center md:col-start-2 md:row-start-3 md:pr-10">
        {/* Um único H1; as quebras de linha ficam por conta do CSS. */}
        <h1 className="text-[length:clamp(1.4375rem,7.2vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#0c2f5a] md:text-[length:clamp(2.125rem,4.5vw,3.25rem)] md:leading-[1.1]">
          <span className="md:block">Aparelho auditivo</span>{" "}
          <span className="md:block">em Indaiatuba</span>
        </h1>
        <p className="mt-3 text-[length:clamp(0.875rem,3.9vw,1.0625rem)] leading-normal text-[#3f5270] md:mt-5 md:max-w-[29rem] md:text-lg md:leading-relaxed lg:text-xl">
          Avaliação, teste e adaptação{" "}
          <span className="hidden md:inline">do aparelho auditivo </span>
          na mesma clínica
          <span className="hidden md:inline">, com acompanhamento de fonoaudiólogos</span>.
        </p>
      </div>

      <div className="relative col-start-2 row-start-2 aspect-[3/5] w-full max-w-[15rem] self-center justify-self-end overflow-hidden rounded-t-full bg-[#e4e6eb] md:col-span-2 md:col-start-3 md:row-span-5 md:row-start-1 md:aspect-auto md:max-w-[760px] md:self-stretch md:rounded-none">
        {/*
          A ordem importa: o React aplica os atributos na ordem em que aparecem,
          e com `src`/`srcSet` antes de `sizes` o browser escolhe o arquivo como
          se a foto ocupasse a tela inteira — baixa o maior, além do que o
          preload do index.html já trouxe.
        */}
        <img
          sizes="(min-width: 768px) min(50vw, 760px), 43vw"
          srcSet={`${PHOTO_SMALL} 560w, ${PHOTO_LARGE} 854w`}
          src={PHOTO_LARGE}
          alt="Fonoaudióloga da Vita Audio mostrando um aparelho auditivo"
          width={854}
          height={1280}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 size-full object-cover object-[56%_0%] md:object-[50%_0%]"
        />
      </div>

      <div
        ref={actionsRef}
        className="col-span-2 col-start-1 row-start-3 mt-5 md:col-span-1 md:col-start-2 md:row-start-4 md:mt-8 md:pr-10"
      >
        {ctaMode === "whatsapp" ? (
          <a href={WHATSAPP_AVALIACAO_URL} target="_blank" rel="noreferrer" className={ctaClass}>
            Agendar pelo WhatsApp
          </a>
        ) : (
          <button type="button" onClick={openWhatsAppLeadPopup} className={ctaClass}>
            Agendar minha avaliação
          </button>
        )}
        <div className="mt-3.5 md:mt-4">
          <GoogleReviewsLink />
        </div>
        <p className="mt-1 text-[length:clamp(0.8125rem,3.7vw,0.875rem)] text-[#3f5270] md:hidden">
          Acompanhamento de fonoaudiólogos.
        </p>
      </div>
    </section>
  )
}
