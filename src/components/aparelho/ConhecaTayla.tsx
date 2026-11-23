import { container } from "../../vita-tw"
import { publicUrl } from "../../utils/publicUrl"

const PORTRAIT = "images/tayla-wana-fonoaudiologa"

const credenciais = [
  "Especialista em Audiologia Clínica",
  "Responsável técnica pela Vita Audio",
  "CRFa 11.721-3",
]

/**
 * Uma grade só para os dois layouts. Mobile: título e credenciais, retrato,
 * texto. Desktop: retrato à esquerda, ocupando as quatro linhas, e o conteúdo à
 * direita, centralizado na altura do retrato pelas linhas elásticas de cima e de
 * baixo.
 */
export function ConhecaTayla() {
  return (
    <section className="bg-[#f7f6f3] py-12 md:py-16" aria-labelledby="tayla-titulo">
      <div
        className={`${container} grid grid-cols-1 gap-y-6 md:grid-cols-[minmax(0,340px)_minmax(0,1fr)] md:grid-rows-[minmax(0,1fr)_auto_auto_minmax(0,1fr)] md:gap-x-14 md:gap-y-5`}
      >
        <header className="md:col-start-2 md:row-start-2">
          <h2
            id="tayla-titulo"
            className="text-[26px] font-semibold leading-snug text-vita-blue md:text-[30px]"
          >
            Conheça a fonoaudióloga Tayla Wana
          </h2>
          <ul className="mt-4 flex list-none flex-wrap gap-2 p-0">
            {credenciais.map((credencial) => (
              <li
                key={credencial}
                className="rounded-full bg-vita-blue/10 px-3 py-1.5 text-[13px] font-medium leading-snug text-[#0c2f5a]"
              >
                {credencial}
              </li>
            ))}
          </ul>
        </header>

        <img
          sizes="(min-width: 768px) 340px, 280px"
          srcSet={`${publicUrl(`${PORTRAIT}-480.webp`)} 480w, ${publicUrl(`${PORTRAIT}-854.webp`)} 854w`}
          src={publicUrl(`${PORTRAIT}-854.webp`)}
          alt="Fonoaudióloga Tayla Wana, de branco, sorrindo para a câmera com a mão próxima ao rosto"
          width={854}
          height={1280}
          loading="lazy"
          decoding="async"
          className="mx-auto h-auto w-full max-w-[280px] rounded-2xl md:col-start-1 md:row-span-4 md:row-start-1 md:max-w-none md:self-center"
        />

        <div className="space-y-4 text-[15px] leading-relaxed text-[#3f5270] md:col-start-2 md:row-start-3 md:text-base">
          <p>
            Formada em Fonoaudiologia pela UniCesumar, em Maringá, e especialista em Audiologia
            Clínica pelo CEFAC, Tayla está à frente da Vita Audio em Indaiatuba. Atua na avaliação
            da audição, na adaptação de aparelhos auditivos e no acompanhamento de pacientes.
          </p>
          <p>
            Seu trabalho é ajudar cada paciente a entender o resultado da avaliação, conhecer as
            opções de aparelho quando houver indicação e receber orientação ao longo da adaptação.
          </p>
        </div>
      </div>
    </section>
  )
}
