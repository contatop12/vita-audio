import { type LegalRouteKey, type RouteKey, getRouteKeyFromPath } from "./paths"

export type PageSeo = {
  title: string
  description: string
}

export const PAGE_SEO: Record<RouteKey, PageSeo> = {
  aparelhoAuditivo: {
    title: "Aparelho Auditivo em Indaiatuba | Vita Audio",
    description:
      "Diagnóstico completo e adaptação de aparelho auditivo em Indaiatuba. Fonoaudiólogos especializados, marcas reconhecidas e atendimento humanizado. Agende agora!",
  },
  audiometria: {
    title: "Audiometria em Indaiatuba | Vita Audio",
    description:
      "Realize sua audiometria em Indaiatuba com fonoaudiólogos especializados. Indicada para dificuldade de ouvir e zumbido. Agende agora na Vita Audio!",
  },
  zumbido: {
    title: "Tratamento para Zumbido no Ouvido em Indaiatuba | Vita Audio",
    description:
      "Sofre com zumbido, apito ou chiado no ouvido? A Vita Audio oferece diagnóstico e tratamento completo em Indaiatuba. Agende sua avaliação!",
  },
  perdaAuditiva: {
    title: "Perda Auditiva em Indaiatuba: Diagnóstico e Tratamento | Vita Audio",
    description:
      "Com dificuldade para ouvir? A Vita Audio oferece diagnóstico completo e adaptação de aparelho auditivo em Indaiatuba. Agende sua avaliação!",
  },
  manutencao: {
    title: "Manutenção de Aparelho Auditivo em Indaiatuba | Vita Audio",
    description:
      "Manutenção de aparelho auditivo em Indaiatuba: limpeza técnica, troca de filtros e tubos, reajuste e revisão completa. Atendemos todas as marcas. Agende!",
  },
  assistenciaTecnica: {
    title: "Assistência Técnica para Aparelho Auditivo em Indaiatuba | Vita Audio",
    description:
      "Assistência técnica para aparelho auditivo em Indaiatuba. Diagnóstico, reparo e troca de peças de todas as marcas, com orçamento aprovado antes. Agende!",
  },
  preco: {
    title: "Aparelho Auditivo: Preços e Valores | Vita Audio Indaiatuba",
    description:
      "Aparelho auditivo a partir de R$ 3.500, em até 21x (cerca de R$ 166/mês), com teste antes de comprar. Conheça modelos e valores na Vita Audio em Indaiatuba.",
  },
  discreto: {
    title: "Aparelho Auditivo Discreto e Pequeno | Vita Audio Indaiatuba",
    description:
      "Conheça opções de aparelhos auditivos pequenos e discretos. Encontre o modelo ideal para sua audição, rotina e preferências com a Vita Audio em Indaiatuba.",
  },
  recarregavel: {
    title: "Aparelho Auditivo Recarregável e Bluetooth | Vita Audio Indaiatuba",
    description:
      "Conheça aparelhos auditivos recarregáveis, modernos e com Bluetooth. Mais praticidade e tecnologia para o dia a dia com a Vita Audio em Indaiatuba.",
  },
  melhorAparelho: {
    title: "Qual o Melhor Aparelho Auditivo? Veja Modelos | Vita Audio",
    description:
      "Descubra como escolher o melhor aparelho auditivo para suas necessidades. Compare modelos, tecnologias e recursos com orientação especializada da Vita Audio em Indaiatuba.",
  },
  idosos: {
    title: "Aparelho Auditivo para Idosos | Vita Audio Indaiatuba",
    description:
      "Procura aparelho auditivo para idosos? Conheça modelos, tecnologias e opções fáceis de usar com acompanhamento de fonoaudiólogas especializadas em Indaiatuba.",
  },
  starkey: {
    title: "Aparelhos Auditivos Starkey: Modelos e Preços | Vita Audio",
    description:
      "Conheça aparelhos auditivos Starkey Genesis AI e Evolv AI, tecnologias, modelos e preços. Atendimento especializado na Vita Audio em Indaiatuba.",
  },
  argosy: {
    title: "Aparelhos Auditivos Argosy: Preços e Modelos | Vita Audio",
    description:
      "Conheça aparelhos auditivos Argosy Vista V e Vista B, modelos, tecnologias e preços. Atendimento especializado na Vita Audio em Indaiatuba.",
  },
  rexton: {
    title: "Aparelhos Auditivos Rexton: Modelos e Preços | Vita Audio",
    description:
      "Conheça aparelhos auditivos Rexton, modelos BiCore, MotionCore e Reach, tecnologias, opções recarregáveis e valores. Vita Audio em Indaiatuba.",
  },
  beltone: {
    title: "Aparelhos Auditivos Beltone: Modelos e Preços | Vita Audio",
    description:
      "Conheça aparelhos auditivos Beltone, linhas Serene, Boost Ultra e Achieve, tecnologias e valores. Atendimento especializado na Vita Audio em Indaiatuba.",
  },
  coselgi: {
    title: "Aparelhos Auditivos Coselgi em Indaiatuba | Vita Audio",
    description:
      "Conheça os aparelhos auditivos Coselgi, a linha Mojo, modelos e valores. Atendimento com fonoaudiólogas especializadas na Vita Audio em Indaiatuba.",
  },
  interton: {
    title: "Aparelhos Auditivos Interton em Indaiatuba | Vita Audio",
    description:
      "Conheça os aparelhos auditivos Interton, linhas Move e Presto, modelos e valores. Atendimento especializado na Vita Audio em Indaiatuba.",
  },
  centroAuditivo: {
    title: "Centro Auditivo em Indaiatuba | Vita Audio",
    description:
      "Centro auditivo em Indaiatuba especializado em aparelhos auditivos. Avaliação, adaptação e acompanhamento com fonoaudiólogas especializadas. Agende!",
  },
}

export const LEGAL_SEO: Record<LegalRouteKey, PageSeo> = {
  privacidade: {
    title: "Política de Privacidade | Vita Audio",
    description:
      "Saiba quais dados pessoais a Vita Audio coleta no site e no atendimento, como eles são usados e protegidos e como exercer seus direitos pela LGPD.",
  },
  termos: {
    title: "Termos de Uso | Vita Audio",
    description:
      "Condições de uso do site da Vita Audio: caráter informativo do conteúdo, preços e ofertas, atendimento pelo WhatsApp, propriedade intelectual e responsabilidades.",
  },
}

export function getSeoForPath(pathname: string): PageSeo {
  const routeKey = getRouteKeyFromPath(pathname)
  return routeKey ? PAGE_SEO[routeKey] : PAGE_SEO.aparelhoAuditivo
}
