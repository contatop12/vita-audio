import { MapPin, Navigation } from "lucide-react"
import { ADDRESS_SHORT, MAPS_DIRECTIONS_URL } from "../../constants/site"
import { container } from "../../vita-tw"
import { publicUrl } from "../../utils/publicUrl"
import { WhatsAppCta } from "./WhatsAppCta"

/** Fecha a página: foto real da fachada, endereço, rota e o último botão de agendamento. */
export function ClinicaLocalizacao() {
  return (
    <section id="sobre-nos" className="bg-white py-12 md:py-16" aria-labelledby="clinica-titulo">
      <div className={`${container} grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-14`}>
        <img
          src={publicUrl("images/F.webp")}
          alt="Fachada da Vita Audio em Indaiatuba"
          width={794}
          height={613}
          loading="lazy"
          decoding="async"
          className="h-auto w-full rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.08)]"
        />

        <div>
          <h2
            id="clinica-titulo"
            className="text-[26px] font-semibold leading-snug text-vita-blue md:text-[30px]"
          >
            Conheça a Vita Audio em Indaiatuba
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#3f5270] md:text-base">
            Avaliação, teste e adaptação acontecem no mesmo endereço, com acompanhamento da nossa
            equipe de fonoaudiólogos.
          </p>
          <address className="mt-5 flex items-start gap-2.5 text-base font-medium not-italic leading-snug text-[#0c2f5a]">
            <MapPin className="mt-0.5 size-5 shrink-0 text-vita-blue" aria-hidden />
            <span>{ADDRESS_SHORT}</span>
          </address>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <WhatsAppCta />
            <a
              href={MAPS_DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-[14px] border border-vita-blue/30 bg-white px-8 py-4 text-base font-semibold text-vita-blue transition hover:bg-vita-blue/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vita-blue sm:w-auto"
            >
              <Navigation className="size-[18px] shrink-0" aria-hidden />
              Como chegar
              <span className="sr-only"> (abre o Google Maps em nova aba)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
