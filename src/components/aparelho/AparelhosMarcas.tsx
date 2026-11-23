import { useRef } from "react"
import { ArrowRight } from "lucide-react"
import { ROUTES } from "../../constants/paths"
import { useHideWhatsAppFloat } from "../../hooks/useHideWhatsAppFloat"
import { container } from "../../vita-tw"
import { publicUrl } from "../../utils/publicUrl"
import { WhatsAppCta } from "./WhatsAppCta"

/**
 * `width`/`height` são as dimensões do arquivo (reservam o espaço e mantêm a
 * proporção). `display` é a largura exibida de cada logo: as marcas têm
 * proporções bem diferentes, então o tamanho é ajustado uma a uma para todas
 * terem peso visual parecido dentro de células iguais.
 */
const marcas = [
  { name: "Rexton", href: ROUTES.rexton, file: "rexton.svg", width: 156, height: 27, display: "w-[112px]" },
  { name: "Argosy", href: ROUTES.argosy, file: "argosy.webp", width: 360, height: 80, display: "w-[122px]" },
  { name: "Coselgi", href: ROUTES.coselgi, file: "coselgi.webp", width: 440, height: 115, display: "w-[118px]" },
  { name: "Beltone", href: ROUTES.beltone, file: "beltone.webp", width: 440, height: 81, display: "w-[124px]" },
  { name: "Interton", href: ROUTES.interton, file: "interton.webp", width: 322, height: 121, display: "w-[104px]" },
  { name: "Starkey", href: ROUTES.starkey, file: "starkey.svg", width: 124, height: 76, display: "w-[86px]" },
]

const modelos = [
  { label: "Modelos discretos", href: ROUTES.discreto },
  { label: "Modelos recarregáveis", href: ROUTES.recarregavel },
]

const linkClass =
  "inline-flex items-center gap-1.5 rounded-sm text-[15px] font-semibold text-vita-blue underline decoration-vita-blue/35 underline-offset-4 transition " +
  "hover:text-vita-blue-dark hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vita-blue"

export function AparelhosMarcas() {
  // As logos da coluna da direita ficam sob o WhatsApp flutuante em telas estreitas.
  const gridRef = useRef<HTMLUListElement>(null)
  useHideWhatsAppFloat(gridRef)

  return (
    <section id="produtos" className="bg-[#f4f8fc] py-12 md:py-16" aria-labelledby="aparelhos-titulo">
      <div className={container}>
        <div className="mx-auto max-w-[720px] text-center">
          <h2
            id="aparelhos-titulo"
            className="text-[26px] font-semibold leading-snug text-vita-blue md:text-[30px]"
          >
            Conheça as opções de aparelhos auditivos
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#3f5270] md:text-base">
            Na avaliação, nossa equipe explica quais opções fazem sentido para sua audição e sua
            rotina. Você pode conhecer modelos discretos, recarregáveis e com conectividade,
            conforme a indicação e a disponibilidade.
          </p>
          <div className="mt-7">
            <WhatsAppCta />
          </div>
          <ul className="mt-5 flex list-none flex-wrap justify-center gap-x-7 gap-y-3 p-0">
            {modelos.map((modelo) => (
              <li key={modelo.href}>
                <a href={modelo.href} className={linkClass}>
                  {modelo.label}
                  <ArrowRight className="size-4 shrink-0" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <h3 className="mt-10 text-center text-lg font-semibold text-[#0c2f5a] md:mt-12 md:text-xl">
          Marcas com que trabalhamos
        </h3>
        <ul
          ref={gridRef}
          className="mt-5 grid list-none grid-cols-2 gap-3 p-0 md:grid-cols-3 lg:grid-cols-6"
        >
          {marcas.map((marca) => (
            <li key={marca.name}>
              <a
                href={marca.href}
                aria-label={marca.name}
                className="flex h-[92px] items-center justify-center rounded-xl border border-vita-blue/10 bg-white px-4 transition hover:border-vita-blue/35 hover:shadow-[0_6px_20px_rgba(0,109,196,0.1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vita-blue"
              >
                <img
                  src={publicUrl(`images/marcas/${marca.file}`)}
                  alt=""
                  width={marca.width}
                  height={marca.height}
                  loading="lazy"
                  decoding="async"
                  className={`h-auto max-w-full ${marca.display}`}
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
