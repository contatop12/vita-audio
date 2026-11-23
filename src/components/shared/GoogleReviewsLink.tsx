import { useEffect, useState } from "react"
import { Star } from "lucide-react"
import {
  GOOGLE_PROFILE_URL,
  GOOGLE_REVIEWS_ENDPOINT,
  GOOGLE_REVIEWS_MANUAL,
  formatGoogleRating,
} from "../../constants/site"

type Summary = { rating: number; count: number }

type State =
  /** API desligada (`GOOGLE_REVIEWS_ENDPOINT` nulo): vale o dado manual da configuração. */
  | { status: "static" }
  | { status: "loading" }
  | { status: "ready"; summary: Summary }
  | { status: "error" }

const REQUEST_TIMEOUT_MS = 5000

/** Só aceita o que dá para exibir: nota de 1 a 5 e contagem inteira positiva. */
function parseSummary(data: unknown): Summary | null {
  if (typeof data !== "object" || data === null) return null
  const { rating, userRatingCount } = data as Record<string, unknown>
  if (typeof rating !== "number" || !(rating >= 1 && rating <= 5)) return null
  if (
    typeof userRatingCount !== "number" ||
    !Number.isInteger(userRatingCount) ||
    userRatingCount < 1
  ) {
    return null
  }
  return { rating, count: userRatingCount }
}

function useGoogleReviews(): State {
  const [state, setState] = useState<State>(
    GOOGLE_REVIEWS_ENDPOINT ? { status: "loading" } : { status: "static" },
  )

  useEffect(() => {
    if (!GOOGLE_REVIEWS_ENDPOINT) return

    let cancelled = false
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

    fetch(GOOGLE_REVIEWS_ENDPOINT, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json() as Promise<unknown>
      })
      .then((data) => {
        if (cancelled) return
        const summary = parseSummary(data)
        setState(summary ? { status: "ready", summary } : { status: "error" })
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error" })
      })
      .finally(() => window.clearTimeout(timeout))

    return () => {
      cancelled = true
      window.clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  return state
}

/** Estrelas preenchidas na proporção da nota (4,6 pinta 92% da fileira). */
function Stars({ rating }: { rating: number }) {
  const row = Array.from({ length: 5 }, (_, i) => (
    <Star key={i} className="size-4 shrink-0 fill-current lg:size-[18px]" strokeWidth={0} />
  ))

  return (
    <span className="relative inline-flex shrink-0" aria-hidden>
      <span className="flex text-[#c5d0de]">{row}</span>
      <span
        className="absolute inset-y-0 left-0 flex overflow-hidden text-[#b45309]"
        style={{ width: `${(rating / 5) * 100}%` }}
      >
        {row}
      </span>
    </span>
  )
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px] shrink-0" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18a11 11 0 0 0 0 9.86l3.66-2.84z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
      />
    </svg>
  )
}

const linkClass =
  "group inline-flex min-h-7 items-center gap-x-2 rounded-sm text-[length:clamp(0.8125rem,3.7vw,0.875rem)] leading-snug text-[#3f5270] " +
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vita-blue lg:text-[15px]"

/**
 * Linha de avaliações do Google, clicável, que abre o perfil oficial da clínica.
 * Busca os números por conta própria: nada aqui atrasa ou bloqueia o botão de
 * agendamento que fica ao lado.
 */
export function GoogleReviewsLink() {
  const state = useGoogleReviews()

  // Nota e contagem: as da API quando ela responde; o dado manual quando ela
  // está desligada. Sem nenhum dos dois, sobra só o link para o perfil.
  const summary =
    state.status === "ready"
      ? {
          rating: state.summary.rating,
          countLabel: `${state.summary.count.toLocaleString("pt-BR")} avaliações`,
        }
      : state.status === "static"
        ? GOOGLE_REVIEWS_MANUAL
        : null

  if (summary) {
    const rating = formatGoogleRating(summary.rating)

    return (
      <a
        href={GOOGLE_PROFILE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
        aria-label={`Nota ${rating} de 5 no Google. ${summary.countLabel}. Ver o perfil da Vita Audio no Google (abre em nova aba)`}
      >
        {/*
          Estrelas e nota ficam sempre juntas; em tela estreita, quem desce para a
          linha de baixo é a contagem. O "·" mora na margem esquerda dela: quando
          ela desce, essa margem cai fora da área visível e o ponto some junto, em
          vez de sobrar pendurado no começo da linha.
        */}
        <span className="overflow-hidden">
          <span className="-ml-4 flex flex-wrap items-center gap-y-0.5">
            <span className="ml-4 inline-flex items-center gap-1.5 whitespace-nowrap">
              <Stars rating={summary.rating} />
              <span>
                <span className="font-bold text-[#0c2f5a]">{rating}</span> no Google
              </span>
            </span>
            <span className="relative ml-4 before:absolute before:-left-[11px] before:content-['·'] group-hover:underline">
              {summary.countLabel}
            </span>
          </span>
        </span>
      </a>
    )
  }

  // Sem dado confirmado (API carregando ou com falha, ou dado manual desligado).
  return (
    <a href={GOOGLE_PROFILE_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
      <GoogleMark />
      <span className="underline decoration-[#3f5270]/35 underline-offset-4 transition group-hover:decoration-current">
        Ver avaliações no Google
      </span>
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  )
}
