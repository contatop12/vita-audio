import { PAGE_SEO } from "../constants/seo"
import { Section02Hero } from "../components"
import { AparelhosMarcas } from "../components/aparelho/AparelhosMarcas"
import { ClinicaLocalizacao } from "../components/aparelho/ClinicaLocalizacao"
import { ComoFuncionaVisita } from "../components/aparelho/ComoFuncionaVisita"
import { ConhecaTayla } from "../components/aparelho/ConhecaTayla"
import { FamiliaresAparelho } from "../components/aparelho/FamiliaresAparelho"
import { HideFloatZone } from "../components/aparelho/HideFloatZone"
import { PacientesReais } from "../components/aparelho/PacientesReais"
import { FaqAccordion } from "../components/shared/FaqAccordion"
import { usePageMeta } from "../hooks/usePageMeta"

/**
 * Respostas curtas, sem preço, exame específico ou condição comercial: esses
 * pontos dependem de confirmação da clínica. Quando a oferta estiver validada,
 * a resposta de valor pode ganhar o link para `/aparelho-auditivo-preco`.
 */
const FAQ_ITEMS = [
  {
    question: "O que acontece na primeira visita?",
    answer:
      "A equipe avalia sua audição e explica o resultado em linguagem simples. Quando há indicação de aparelho, apresenta as opções e tira suas dúvidas. Para saber o que está incluído na consulta, fale com a equipe pelo WhatsApp.",
  },
  {
    question: "Como funciona o teste do aparelho auditivo?",
    answer:
      "Quando há indicação, a equipe explica como o teste funciona e orienta você durante o uso. As condições podem variar conforme o modelo; consulte a equipe.",
  },
  {
    question: "Quanto custa um aparelho auditivo?",
    answer:
      "O valor depende do modelo e dos recursos indicados. Fale com a equipe para consultar opções e condições.",
  },
  {
    question: "Preciso de encaminhamento médico para agendar?",
    answer:
      "Não. Você pode agendar diretamente com a Vita Audio pelo WhatsApp, sem pedido médico.",
  },
  {
    question: "Como funciona o acompanhamento depois da adaptação?",
    answer:
      "Se você passar a usar um aparelho, a equipe orienta o uso e acompanha os ajustes necessários ao longo da adaptação.",
  },
]

/**
 * Ordem da página: primeira dobra, pacientes, fonoaudióloga, etapas da visita,
 * aparelhos e marcas, familiares, dúvidas e, por fim, clínica com localização e
 * o último botão de agendamento. Os links de audiometria, perda auditiva,
 * zumbido e manutenção ficam no rodapé.
 */
export function AparelhoAuditivoPageWA() {
  usePageMeta(PAGE_SEO.aparelhoAuditivo)

  return (
    <>
      <Section02Hero ctaMode="whatsapp" />
      <PacientesReais />
      <ConhecaTayla />
      <ComoFuncionaVisita />
      <AparelhosMarcas />
      <FamiliaresAparelho />
      <HideFloatZone>
        <FaqAccordion title="Dúvidas antes de agendar" items={FAQ_ITEMS} />
      </HideFloatZone>
      <ClinicaLocalizacao />
    </>
  )
}
