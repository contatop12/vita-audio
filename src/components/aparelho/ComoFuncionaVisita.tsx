import { container } from "../../vita-tw"
import { WhatsAppCta } from "./WhatsAppCta"

/**
 * A copy descreve o atendimento sem prometer exames específicos, teste gratuito
 * ou condições comerciais: o que a consulta gratuita da faixa inclui ainda
 * depende de confirmação da clínica.
 */
const etapas = [
  {
    title: "Entenda sua audição",
    description: "A equipe avalia sua audição e explica o resultado em linguagem simples.",
  },
  {
    title: "Conheça as opções de aparelho",
    description:
      "Quando houver indicação, a equipe apresenta opções para sua rotina e explica como funciona o teste.",
  },
  {
    title: "Receba orientação na adaptação",
    description:
      "Se você passar a usar um aparelho, a equipe orienta o uso e acompanha os ajustes necessários.",
  },
]

export function ComoFuncionaVisita() {
  return (
    <section className="bg-white py-12 md:py-16" aria-labelledby="visita-titulo">
      <div className={container}>
        <h2
          id="visita-titulo"
          className="text-center text-[26px] font-semibold leading-snug text-vita-blue md:text-[30px]"
        >
          Da avaliação à adaptação, na mesma clínica
        </h2>

        <ol className="mt-8 grid list-none grid-cols-1 gap-4 p-0 md:mt-10 md:grid-cols-3 md:gap-5">
          {etapas.map((etapa, index) => (
            <li
              key={etapa.title}
              className="flex gap-4 rounded-2xl border border-vita-blue/10 bg-[#f4f8fc] p-5 md:flex-col md:gap-0 md:p-6"
            >
              <span
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-vita-blue text-base font-bold text-white md:mb-4"
                aria-hidden
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-lg font-semibold leading-snug text-[#0c2f5a]">
                  <span className="sr-only">Etapa {index + 1}: </span>
                  {etapa.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#3f5270]">{etapa.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-8 text-center md:mt-10">
          <WhatsAppCta />
        </div>
      </div>
    </section>
  )
}
