/** Links e contactos centralizados */
export const SITE_ORIGIN = "https://audicao.vitaaudio.com.br"
export const WHATSAPP_URL = "https://wa.me/5519991460270"
export const WHATSAPP_CHAT_URL = "https://wa.me/5519991460270"
export const WHATSAPP_GOOGLE_MESSAGE =
  "Olá, vim pelo google e gostaria de mais informações"
export const WHATSAPP_LANDING_URL = `${WHATSAPP_CHAT_URL}?text=${encodeURIComponent(WHATSAPP_GOOGLE_MESSAGE)}`

/**
 * Mensagem do botão da primeira dobra de `/aparelho-auditivo`. O número e o
 * destino são os mesmos dos demais CTAs; o GTM só acrescenta o protocolo ao fim
 * do texto, seja ele qual for, então a atribuição não depende da mensagem.
 */
export const WHATSAPP_AVALIACAO_MESSAGE =
  "Olá! Gostaria de saber como funciona a avaliação auditiva e quais horários vocês têm em Indaiatuba."
export const WHATSAPP_AVALIACAO_URL = `${WHATSAPP_CHAT_URL}?text=${encodeURIComponent(WHATSAPP_AVALIACAO_MESSAGE)}`
export const LEAD_WEBHOOK_URL =
  "https://n8n.sitespdoze.com.br/webhook/vita-audio-lp"
export const WHATSAPP_FOOTER_URL = WHATSAPP_CHAT_URL
export const PHONE_HREF = "tel:+5519991460270"
export const PHONE_DISPLAY = "(19) 99146-0270"
export const CALL_PHONE_DISPLAY = "(19) 99146-0270"
export const CALL_PHONE_HREF = "tel:+5519991460270"
export const WHATSAPP_DISPLAY = "(19) 99146-0270"
export const CONTACT_EMAIL = "contato@vitaaudio.com.br"
export const ADDRESS_LINE =
  "R. Tuiuti, 460 - Cidade Nova I, Indaiatuba - SP, 13339-010"

/** Linhas do endereço para exibição no rodapé (evita quebras feias no meio). */
export const ADDRESS_LINES = [
  "R. Tuiuti, 460 - Cidade Nova I",
  "Indaiatuba - SP, 13339-010",
] as const

/** Iframe do Google Maps (embed por endereço). Se o mapa não carregar, substitua pelo código “Incorporar mapa” da ficha do Google Meu Negócio. */
export const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  "R. Tuiuti, 460 - Cidade Nova I, Indaiatuba - SP, 13339-010",
)}&output=embed&z=16&hl=pt`
export const BUSINESS_HOURS = [
  { day: "segunda-feira", hours: "08:30–18:00" },
  { day: "terça-feira", hours: "08:30–18:00" },
  { day: "quarta-feira", hours: "08:30–18:00" },
  { day: "quinta-feira", hours: "08:30–18:00" },
  { day: "sexta-feira", hours: "08:30–18:00" },
  { day: "sábado", hours: "08:00–12:00" },
  { day: "domingo", hours: "Fechado" },
] as const

export const INSTAGRAM_URL = "https://www.instagram.com/vitaaudiobrasil/"
export const FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=61558805426979"

/**
 * Razão social e CNPJ do controlador dos dados, exibidos na Política de
 * Privacidade e nos Termos de Uso. Enquanto `null`, as páginas identificam a
 * empresa só como “Vita Audio”.
 */
export const COMPANY_LEGAL_NAME: string | null = null
export const COMPANY_CNPJ: string | null = null

/** Crédito no rodapé — agência / desenvolvimento. */
export const P12_DIGITAL_SITE_URL = "https://sites.p12digital.com.br/"

/** Página de busca / ficha Google — use para “Ver todas as avaliações”. */
export const GOOGLE_BUSINESS_REVIEWS_URL =
  "https://www.google.com/maps?cid=2260851949204657781"

/**
 * Avaliações do Google — fonte única da nota e da contagem exibidas no site
 * (linha da primeira dobra de `/aparelho-auditivo` e bloco "Avaliações no
 * Google" das demais páginas).
 *
 * `GOOGLE_PROFILE_URL`: perfil oficial da unidade (R. Tuiuti, 460).
 *
 * `GOOGLE_REVIEWS_ENDPOINT`: endpoint próprio (backend ou função serverless)
 * que consulta o Places API (New) e devolve `{ rating, userRatingCount }`.
 * Enquanto `null`, vale o dado manual de `GOOGLE_REVIEWS_MANUAL`.
 *
 * `GOOGLE_REVIEWS_MANUAL`: nota e contagem conferidas à mão no perfil. Atualize
 * quando mudarem. Se deixar de haver dado confirmado, troque por `null`: o site
 * passa a mostrar só o link "Ver avaliações no Google", sem nota.
 */
export const GOOGLE_PROFILE_URL = "https://share.google/AZCFeTsrJxJkwhTzz"
export const GOOGLE_REVIEWS_ENDPOINT: string | null = null
export const GOOGLE_REVIEWS_MANUAL: { rating: number; countLabel: string } | null = {
  rating: 5,
  countLabel: "Mais de 245 avaliações",
}

/** Nota no formato brasileiro, com uma casa decimal ("5,0"). */
export function formatGoogleRating(rating: number): string {
  return rating.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 })
}

/** Endereço em uma linha e rota no Google Maps até a clínica. */
export const ADDRESS_SHORT = "Rua Tuiuti, 460, Cidade Nova I, Indaiatuba/SP"
export const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  ADDRESS_LINE,
)}`
