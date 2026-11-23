import { ArrowRight } from "lucide-react"
import { ROUTES } from "../../constants/paths"
import { container } from "../../vita-tw"
import { WhatsAppCta } from "./WhatsAppCta"

export function FamiliaresAparelho() {
  return (
    <section className="bg-white py-12 md:py-16" aria-labelledby="familiares-titulo">
      <div className={container}>
        <div className="mx-auto max-w-[760px] rounded-2xl border border-vita-blue/10 bg-[#f4f8fc] p-6 text-center sm:p-10">
          <h2
            id="familiares-titulo"
            className="text-2xl font-semibold leading-snug text-vita-blue md:text-[28px]"
          >
            Está pesquisando um aparelho auditivo para alguém da família?
          </h2>
          <p className="mx-auto mt-4 max-w-[560px] text-[15px] leading-relaxed text-[#3f5270] md:text-base">
            Nossa equipe pode orientar você e seu familiar sobre a avaliação, as opções de aparelho e
            a adaptação. Tire suas dúvidas pelo WhatsApp antes de agendar.
          </p>
          <div className="mt-7">
            <WhatsAppCta>Conversar com a equipe pelo WhatsApp</WhatsAppCta>
          </div>
          <p className="mt-5">
            <a
              href={ROUTES.idosos}
              className="inline-flex items-center gap-1.5 rounded-sm text-[15px] font-semibold text-vita-blue underline decoration-vita-blue/35 underline-offset-4 transition hover:text-vita-blue-dark hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vita-blue"
            >
              Aparelho auditivo para idosos
              <ArrowRight className="size-4 shrink-0" aria-hidden />
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
