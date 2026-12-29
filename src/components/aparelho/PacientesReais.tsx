import { ExternalLink } from "lucide-react"
import { GOOGLE_PROFILE_URL } from "../../constants/site"
import { container } from "../../vita-tw"
import { publicUrl } from "../../utils/publicUrl"

/**
 * Fotos reais da recepção da clínica e trechos de avaliações publicadas no
 * Google. Foto e relato são de pessoas diferentes: cada relato leva o nome de
 * quem escreveu, e a foto é descrita só pelo que mostra.
 *
 * Os arquivos `-topo-` já vêm em 4:3, só com a parte que o card exibe: a foto
 * inteira é 3:4 e quase metade dela seria baixada sem aparecer.
 */
const registros = [
  {
    photo: "images/paciente-vita-audio-1-topo",
    alt: "Paciente de boné ao lado da fonoaudióloga Tayla Wana na recepção da Vita Audio, em frente ao letreiro da clínica",
    quote:
      "O atendimento foi de excelência, desde a recepção (Natasha), até a Dra. Tayla, profissional extremamente competente, dedicada e atenciosa, que não mede esforços para a plena satisfação de seus clientes!",
    author: "Renate Hoffmann",
  },
  {
    photo: "images/paciente-vita-audio-2-topo",
    alt: "Paciente fazendo sinal de positivo ao lado da fonoaudióloga na recepção da Vita Audio, em frente ao letreiro da clínica",
    quote:
      "Fomos muito bem recebidos, com atenção, cuidado e profissionalismo em todos os momentos. A dedicação, a paciência e a forma clara como conduziram o atendimento fizeram toda a diferença.",
    author: "Andressa Santos de Jesus",
  },
]

export function PacientesReais() {
  return (
    <section className="bg-white py-10 md:py-14" aria-labelledby="pacientes-titulo">
      <div className={container}>
        <h2
          id="pacientes-titulo"
          className="text-center text-[26px] font-semibold leading-snug text-vita-blue md:text-[30px]"
        >
          Quem já passou pela Vita Audio
        </h2>

        <div className="mt-6 grid grid-cols-1 gap-5 md:mt-8 md:grid-cols-2 md:gap-6">
          {registros.map((registro) => (
            <article
              key={registro.author}
              className="flex flex-col overflow-hidden rounded-2xl border border-vita-blue/10 bg-[#f4f8fc]"
            >
              <img
                sizes="(min-width: 1148px) 538px, (min-width: 768px) calc(50vw - 36px), calc(100vw - 48px)"
                srcSet={`${publicUrl(`${registro.photo}-480.webp`)} 480w, ${publicUrl(`${registro.photo}-800.webp`)} 800w`}
                src={publicUrl(`${registro.photo}-800.webp`)}
                alt={registro.alt}
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="aspect-4/3 w-full object-cover object-top md:aspect-16/10"
              />
              <figure className="flex flex-1 flex-col p-5 md:p-6">
                <blockquote className="flex-1 text-[15px] leading-relaxed text-[#3f5270]">
                  &ldquo;{registro.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-sm leading-snug">
                  <span className="block font-semibold text-[#0c2f5a]">{registro.author}</span>
                  <span className="text-[#3f5270]">Trecho de avaliação publicada no Google</span>
                </figcaption>
              </figure>
            </article>
          ))}
        </div>

        <p className="mt-6 text-center">
          <a
            href={GOOGLE_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-sm text-[15px] font-semibold text-vita-blue underline decoration-vita-blue/35 underline-offset-4 transition hover:text-vita-blue-dark hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vita-blue"
          >
            Ver avaliações no Google
            <ExternalLink className="size-4 shrink-0" aria-hidden />
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
        </p>
      </div>
    </section>
  )
}
