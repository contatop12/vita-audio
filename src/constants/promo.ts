/**
 * Oferta da faixa promocional — fonte única dos textos de desktop e de mobile,
 * para os dois não saírem de sincronia.
 *
 * `validUntil` define o prazo:
 *  - `null`: prazo rolante. A faixa mostra sempre a data de amanhã (fuso de São
 *    Paulo) e nunca expira — é a lógica que o site já usava.
 *  - `"AAAA-MM-DD"`: prazo fixo. A faixa mostra essa data e some sozinha depois
 *    do fim desse dia em São Paulo. Para trocar de campanha, atualize a data e
 *    os textos aqui.
 */
export const PROMO_OFFER: {
  validUntil: string | null
  desktop: string
  mobile: string
  cta: string
} = {
  validUntil: null,
  desktop: "Ganhe consulta gratuita e até 45% de desconto nos aparelhos auditivos.",
  mobile: "Consulta grátis + até 45% de desconto",
  cta: "Agende agora!",
}

const TIME_ZONE = "America/Sao_Paulo"

const pad = (value: number) => String(value).padStart(2, "0")

/** Ano, mês e dia de `date` no fuso de São Paulo. */
function saoPauloDate(date: Date) {
  const parts = new Intl.DateTimeFormat("pt-BR", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date)
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value)

  return { year: get("year"), month: get("month"), day: get("day") }
}

/** Data de amanhã em São Paulo, como "DD/MM". */
export function tomorrowInSaoPaulo(now = new Date()): string {
  const today = saoPauloDate(now)
  const tomorrow = new Date(Date.UTC(today.year, today.month - 1, today.day + 1))
  return `${pad(tomorrow.getUTCDate())}/${pad(tomorrow.getUTCMonth() + 1)}`
}

/**
 * Data-limite exibida na faixa, como "DD/MM".
 * Devolve `null` quando a campanha de prazo fixo já venceu — a faixa não aparece.
 */
export function promoDeadline(now = new Date()): string | null {
  const { validUntil } = PROMO_OFFER
  if (!validUntil) return tomorrowInSaoPaulo(now)

  const [year, month, day] = validUntil.split("-").map(Number)
  const today = saoPauloDate(now)
  const expired =
    today.year * 10000 + today.month * 100 + today.day > year * 10000 + month * 100 + day

  return expired ? null : `${pad(day)}/${pad(month)}`
}
