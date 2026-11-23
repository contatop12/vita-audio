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
 * Linha de avaliações da primeira dobra de `/aparelho-auditivo`.
 *
 * `GOOGLE_PROFILE_URL`: perfil oficial da unidade (R. Tuiuti, 460), usado em
 * todos os estados da linha.
 *
 * `GOOGLE_REVIEWS_ENDPOINT`: endpoint próprio (backend ou função serverless)
 * que consulta o Places API (New) e devolve `{ rating, userRatingCount }`.
 * Enquanto `null`, a linha mostra a nota e o texto fixos abaixo
 * (`GOOGLE_REVIEWS_STATIC_RATING` e `GOOGLE_REVIEWS_STATIC_LABEL`) — atualize os
 * dois à mão quando a nota ou o número de avaliações mudar no perfil.
 */
export const GOOGLE_PROFILE_URL = "https://share.google/jQAIkrwuAwIB4qIJB"
export const GOOGLE_REVIEWS_ENDPOINT: string | null = null
export const GOOGLE_REVIEWS_STATIC_RATING = 5
export const GOOGLE_REVIEWS_STATIC_LABEL = "+245 avaliações no Google"

/** Resumo exibido no bloco — ajuste conforme o Google Meu Negócio. */
export const GOOGLE_REVIEWS_RATING = "5.0"
export const GOOGLE_REVIEWS_COUNT_LABEL = "72 avaliações"
