 # Rotas — Vita Audio

Site: `https://audicao.vitaaudio.com.br`

Roteamento: `ROUTE_PAGES` em `src/App.tsx`. O build gera um HTML pronto por rota e o React só hidrata (ver "HTML por rota").  
Definições em `src/constants/paths.ts` (`ROUTES`, `WHATSAPP_ROUTES`).

---

## Rotas principais

| Rota | Componente | Descrição |
|------|-----------|-----------|
| `/aparelho-auditivo` | `AparelhoAuditivoPage` | Página principal — aparelho auditivo |
| `/audiometria` | `AudiometriaPage` | Exames de audiometria |
| `/zumbido-no-ouvido` | `ZumbidoPage` | Tratamento de zumbido |
| `/perda-auditiva` | `PerdaAuditivaPage` | Perda auditiva — diagnóstico e tratamento |
| `/manutencao-de-aparelho-auditivo` | `ManutencaoPage` | Manutenção de aparelho auditivo — limpeza, troca de peças e reajuste |
| `/assistencia-tecnica-aparelho-auditivo` | `AssistenciaTecnicaPage` | Assistência técnica — diagnóstico e reparo |

### Cluster comercial de aparelhos auditivos

| Rota | Componente | Descrição |
|------|-----------|-----------|
| `/aparelho-auditivo-preco` | `PrecoPage` | Preço e valores — por que o preço varia, tipos e faixas de tecnologia |
| `/aparelho-auditivo-discreto` | `DiscretoPage` | Modelos discretos, intracanais e retroauriculares compactos |
| `/aparelho-auditivo-recarregavel` | `RecarregavelPage` | Recarregáveis e Bluetooth — concentra também a intenção de conectividade |
| `/melhor-aparelho-auditivo` | `MelhorAparelhoPage` | Como escolher — página central de comparação do cluster |
| `/aparelho-auditivo-para-idosos` | `IdososPage` | Aparelho para idosos — também voltada a filhos e familiares |
| `/aparelho-auditivo-starkey` | `StarkeyPage` | Marca Starkey — linhas Genesis AI e Evolv AI |
| `/aparelho-auditivo-argosy` | `ArgosyPage` | Marca Argosy — linhas Vista V e Vista B |
| `/aparelho-auditivo-rexton` | `RextonPage` | Marca Rexton — linhas BiCore, MotionCore e Reach |
| `/aparelho-auditivo-beltone` | `BeltonePage` | Marca Beltone — linhas Serene, Boost Ultra e Achieve |
| `/aparelho-auditivo-coselgi` | `CoselgiPage` | Marca Coselgi — linha Mojo |
| `/aparelho-auditivo-interton` | `IntertonPage` | Marca Interton — linhas Move e Presto |
| `/centro-auditivo-indaiatuba` | `CentroAuditivoPage` | Página institucional/local — a clínica, serviços, marcas, endereço |

### Páginas institucionais

| Rota | Componente | Descrição |
|------|-----------|-----------|
| `/politica-de-privacidade` | `PoliticaPrivacidadePage` | Política de Privacidade (LGPD) — linkada no rodapé, no aviso de cookies e no consentimento do formulário |
| `/termos-de-uso` | `TermosDeUsoPage` | Termos de Uso — linkado no rodapé |

Ficam em `LEGAL_ROUTES` (fora de `ROUTES`): não são landing pages, então não têm
variante `/whatsapp`, `/obrigado` nem conversão própria no Ads. O layout comum está
em `shared/LegalDocument`. Razão social e CNPJ entram em `COMPANY_LEGAL_NAME` e
`COMPANY_CNPJ` (`src/constants/site.ts`) e aparecem nos dois textos quando preenchidos.

### Subrotas

| Rota | Componente | Descrição |
|------|-----------|-----------|
| `/{rota}/obrigado` | `ObrigadoPage` | Confirmação após envio de formulário. Nenhuma rota tem formulário desde `af63a57`; fica de pé só para link antigo |

> Qualquer caminho não reconhecido mostra o conteúdo de `/aparelho-auditivo`, sem mudar a URL.

`/audiometria/zumbido-no-ouvido` (com ou sem barra) redireciona na borda, com 301, para
`/zumbido-no-ouvido` (`public/_redirects`). A query segue junto e o GTM só carrega no destino.

---

## HTML por rota

`npm run build` termina em `scripts/prerender.mjs`, que grava `dist/<rota>.html` com a página
montada, o título e a descrição de cada rota. As rotas saem de `ROUTES` e `LEGAL_ROUTES`: rota
nova entra sozinha. Os demais caminhos (`/obrigado`, `/whatsapp`, desconhecidos) recebem o
`index.html` vazio e montam no browser.

- Use `npm run build`. Só `vite build` publica o site sem o HTML pronto: funciona, mas volta a ser lento.
- O componente não pode ler `window`, `localStorage` ou a data de hoje durante o render, só em
  `useEffect`. O HTML é do dia do build e tem de ser igual ao primeiro render no browser.
- A data da faixa promocional é a exceção: sai do build como `--/--` e é preenchida na visita,
  antes da primeira pintura (`promoDateScript` em `src/constants/promo.ts`).

---

## CTA das páginas: WhatsApp direto

Todas as rotas base renderizam a variante `…PageWA`: CTAs são links diretos para
`https://wa.me/5519991460270`, sem popup de formulário e sem o fluxo `/obrigado`.

| Rota base | Componente renderizado | CTA |
|-----------|------------------------|-----|
| `/aparelho-auditivo` | `AparelhoAuditivoPageWA` | WhatsApp direto |
| `/audiometria` | `AudiometriaPageWA` | WhatsApp direto |
| `/zumbido-no-ouvido` | `ZumbidoPageWA` | WhatsApp direto |
| `/perda-auditiva` | `PerdaAuditivaPageWA` | WhatsApp direto |
| `/manutencao-de-aparelho-auditivo` | `ManutencaoPageWA` | WhatsApp direto |
| `/assistencia-tecnica-aparelho-auditivo` | `AssistenciaTecnicaPageWA` | WhatsApp direto |
| `/aparelho-auditivo-preco` | `PrecoPageWA` | WhatsApp direto |
| `/aparelho-auditivo-discreto` | `DiscretoPageWA` | WhatsApp direto |
| `/aparelho-auditivo-recarregavel` | `RecarregavelPageWA` | WhatsApp direto |
| `/melhor-aparelho-auditivo` | `MelhorAparelhoPageWA` | WhatsApp direto |
| `/aparelho-auditivo-para-idosos` | `IdososPageWA` | WhatsApp direto |
| `/aparelho-auditivo-starkey` | `StarkeyPageWA` | WhatsApp direto |
| `/aparelho-auditivo-argosy` | `ArgosyPageWA` | WhatsApp direto |
| `/aparelho-auditivo-rexton` | `RextonPageWA` | WhatsApp direto |
| `/aparelho-auditivo-beltone` | `BeltonePageWA` | WhatsApp direto |
| `/aparelho-auditivo-coselgi` | `CoselgiPageWA` | WhatsApp direto |
| `/aparelho-auditivo-interton` | `IntertonPageWA` | WhatsApp direto |
| `/centro-auditivo-indaiatuba` | `CentroAuditivoPageWA` | WhatsApp direto |

As exportações com formulário (`PrecoPage`, `AudiometriaPage`, …) continuam nos
arquivos, sem uso no roteamento — é o que permite reverter trocando uma linha
por rota no `App.tsx`.

---

## Rotas `/whatsapp` aposentadas

O comportamento delas passou para a rota base, então **redirecionam** (via
`retiredWhatsappTarget` em `paths.ts` + `window.location.replace`). Ficam de pé só
para não quebrar anúncio, link ou QR que ainda aponte para lá. O redirect leva
junto a query e o hash (`utm_*`, `gclid`, `gbraid`…): sem isso o lead chega ao CRM
sem UTM (aconteceu de 26/08 a 04/12/2026 com o anúncio do grupo Indaiatuba, que
aponta para `/aparelho-auditivo/whatsapp`).

| Rota | Redireciona para |
|------|------------------|
| `/audiometria/whatsapp` | `/audiometria` |
| `/zumbido-no-ouvido/whatsapp` | `/zumbido-no-ouvido` |
| `/perda-auditiva/whatsapp` | `/perda-auditiva` |
| `/manutencao-de-aparelho-auditivo/whatsapp` | `/manutencao-de-aparelho-auditivo` |
| `/assistencia-tecnica-aparelho-auditivo/whatsapp` | `/assistencia-tecnica-aparelho-auditivo` |
| `/aparelho-auditivo-preco/whatsapp` | `/aparelho-auditivo-preco` |
| `/aparelho-auditivo-discreto/whatsapp` | `/aparelho-auditivo-discreto` |
| `/aparelho-auditivo-recarregavel/whatsapp` | `/aparelho-auditivo-recarregavel` |
| `/melhor-aparelho-auditivo/whatsapp` | `/melhor-aparelho-auditivo` |
| `/aparelho-auditivo-para-idosos/whatsapp` | `/aparelho-auditivo-para-idosos` |
| `/aparelho-auditivo-starkey/whatsapp` | `/aparelho-auditivo-starkey` |
| `/aparelho-auditivo-argosy/whatsapp` | `/aparelho-auditivo-argosy` |
| `/aparelho-auditivo-rexton/whatsapp` | `/aparelho-auditivo-rexton` |
| `/aparelho-auditivo-beltone/whatsapp` | `/aparelho-auditivo-beltone` |
| `/aparelho-auditivo-coselgi/whatsapp` | `/aparelho-auditivo-coselgi` |
| `/aparelho-auditivo-interton/whatsapp` | `/aparelho-auditivo-interton` |
| `/aparelho-auditivo/whatsapp` | `/aparelho-auditivo` |
| `/centro-auditivo-indaiatuba/whatsapp` | `/centro-auditivo-indaiatuba` |

---

## Rastreio (GTM-5867VHW5)

Cada rota base tem a **sua** conversão de clique no WhatsApp no Google Ads: uma
tag `05 | <rota> | ADS — Conversão WhatsApp` com o gatilho `wa.me - <rota>`
(Click URL contém `wa.me` e Page Path `^/<rota>/?$`). Não há tag genérica.

**Rota nova = ação de conversão nova no Ads + tag e gatilho no GTM.** Sem isso o
clique da página não conta no Ads (foi o que aconteceu com
`/centro-auditivo-indaiatuba`, publicada sem tag). As páginas institucionais são
a exceção: não recebem anúncio, então ficam sem tag de conversão. O resto do rastreio vale para
qualquer rota sem configuração: protocolo no link, coletor do CRM, GA4
(`G-F416MQ3SE8`) e o `generate_lead`.

---

## Estrutura de arquivos

```
src/
├── App.tsx                         ← Rotas e montagem da página
├── entry-server.tsx                ← Gera o HTML de cada rota no build
├── constants/
│   ├── paths.ts                    ← ROUTES, WHATSAPP_ROUTES
│   └── seo.ts                      ← Meta titles e descriptions
└── pages/
    ├── AparelhoAuditivoPage.tsx
    ├── AparelhoAuditivoPageWA.tsx  ← Variante WhatsApp
    ├── AudiometriaPage.tsx
    ├── AudiometriaPageWA.tsx       ← Variante WhatsApp
    ├── ZumbidoPage.tsx
    ├── ZumbidoPageWA.tsx           ← Variante WhatsApp
    ├── PerdaAuditivaPage.tsx
    ├── PerdaAuditivaPageWA.tsx     ← Variante WhatsApp
    ├── ManutencaoPage.tsx
    ├── ManutencaoPageWA.tsx        ← Variante WhatsApp
    ├── AssistenciaTecnicaPage.tsx
    ├── AssistenciaTecnicaPageWA.tsx ← Variante WhatsApp
    ├── PrecoPage.tsx                ← Exporta PrecoPage e PrecoPageWA
    ├── DiscretoPage.tsx             ← Exporta DiscretoPage e DiscretoPageWA
    ├── RecarregavelPage.tsx         ← Exporta RecarregavelPage e RecarregavelPageWA
    ├── MelhorAparelhoPage.tsx       ← Exporta MelhorAparelhoPage e MelhorAparelhoPageWA
    ├── IdososPage.tsx               ← Exporta IdososPage e IdososPageWA
    ├── StarkeyPage.tsx              ← Exporta StarkeyPage e StarkeyPageWA
    ├── ArgosyPage.tsx               ← Exporta ArgosyPage e ArgosyPageWA
    ├── RextonPage.tsx               ← Exporta RextonPage e RextonPageWA
    ├── BeltonePage.tsx              ← Exporta BeltonePage e BeltonePageWA
    ├── CoselgiPage.tsx              ← Exporta CoselgiPage e CoselgiPageWA
    ├── IntertonPage.tsx             ← Exporta IntertonPage e IntertonPageWA
    ├── CentroAuditivoPage.tsx       ← Exporta CentroAuditivoPage e CentroAuditivoPageWA
    └── ObrigadoPage.tsx
```

> As páginas do cluster comercial mantêm um único arquivo por tema: o conteúdo
> fica em um componente interno que recebe `ctaMode` (`"form"` ou `"whatsapp"`),
> e o arquivo exporta as duas variantes. Isso evita manter duas cópias da copy.

### Componentes compartilhados adicionados para o cluster

| Componente | Uso |
|-----------|-----|
| `shared/BlocoConteudo` | Seção de texto com bullets, frase de fecho e CTA opcional |
| `shared/TabelaComparativa` | Tabela comparativa responsiva (tabela no desktop, cards no mobile) |
| `shared/CardsLinhas` | Blocos de linha de produto (Genesis/Evolv, Vista V/B, BiCore/MotionCore/Reach) |
| `shared/SeletorIntencao` | Microsseletor de intenção com mensagem pré-preenchida no WhatsApp |
| `shared/PaginasRelacionadas` | Links internos entre as páginas do cluster |
| `shared/OndeEstamos` | Endereço, horários, região atendida e link de rota |

---

## Contato direto (WhatsApp)

| Finalidade | Link |
|-----------|------|
| CTA de todas as páginas | `https://wa.me/5519991460270` (texto "Olá, vim pelo google…"; o GTM acrescenta `[Protocolo: VITA-…]`) |
| Botão da primeira dobra de `/aparelho-auditivo` | Mesmo número, com o texto "Olá! Gostaria de saber como funciona a avaliação auditiva e quais horários vocês têm em Indaiatuba." (`WHATSAPP_AVALIACAO_URL`) |

Fonte: `src/constants/site.ts`.

---

## Landing `/aparelho-auditivo`

Só esta rota usa o hero em duas colunas (`Section02Hero`), a faixa compacta
(`Section01TopBar` com `variant="offer"`, ligada por `topBarVariant` em `App.tsx`)
e os blocos de `src/components/aparelho/`. As demais seguem com `shared/HeroPage`,
a faixa clássica e os blocos compartilhados.

Ordem da página (`src/pages/AparelhoAuditivoPageWA.tsx`):

| # | Bloco | Componente |
|---|-------|-----------|
| 1 | Primeira dobra | `Section02Hero` |
| 2 | Quem já passou pela Vita Audio | `aparelho/PacientesReais` |
| 3 | Conheça a fonoaudióloga Tayla Wana | `aparelho/ConhecaTayla` |
| 4 | Da avaliação à adaptação, na mesma clínica | `aparelho/ComoFuncionaVisita` |
| 5 | Aparelhos e marcas | `aparelho/AparelhosMarcas` |
| 6 | Atendimento para familiares | `aparelho/FamiliaresAparelho` |
| 7 | Dúvidas antes de agendar | `shared/FaqAccordion` (perguntas no arquivo da página) |
| 8 | Clínica, localização e CTA final | `aparelho/ClinicaLocalizacao` |

Os links de audiometria, perda auditiva, zumbido e manutenção ficam no rodapé.

| O que | Onde mexer |
|-------|-----------|
| Textos e prazo da faixa promocional | `src/constants/promo.ts` — `validUntil: null` mantém o prazo rolante ("até amanhã"); com uma data `AAAA-MM-DD` a faixa some sozinha depois desse dia (fuso de São Paulo) |
| Nota e contagem de avaliações do Google | `GOOGLE_PROFILE_URL`, `GOOGLE_REVIEWS_MANUAL` e `GOOGLE_REVIEWS_ENDPOINT` em `src/constants/site.ts` — valem para a linha do hero e para o bloco "Avaliações no Google" das outras páginas |
| Foto e logo do hero | `public/images/hero-fono-aparelho-{560,854}.webp` e `vita-audio-logo-azul.svg`. Trocou o nome ou o `sizes` da foto? Atualize também o preload no `index.html` |
| Fotos de pacientes e relatos | `registros` em `aparelho/PacientesReais.tsx`; fotos em `public/images/paciente-vita-audio-{1,2}-topo-{480,800}.webp`, já recortadas em 4:3 |
| Retrato e texto da Tayla | `aparelho/ConhecaTayla.tsx`; retrato em `public/images/tayla-wana-fonoaudiologa-{480,854}.webp` |
| Logos das marcas | `marcas` em `aparelho/AparelhosMarcas.tsx`; arquivos em `public/images/marcas/` |
| Botões de WhatsApp dos blocos | `aparelho/WhatsAppCta.tsx` (mensagem padrão, `WHATSAPP_LANDING_URL`) |

Enquanto `GOOGLE_REVIEWS_ENDPOINT` for `null`, vale o dado manual de
`GOOGLE_REVIEWS_MANUAL` ("★★★★★ 5,0 no Google · Mais de 245 avaliações") — atualize
à mão quando a nota ou a contagem mudar no perfil. Com um endpoint que devolva
`{ "rating": 4.9, "userRatingCount": 246 }`, o hero passa a mostrar a nota e a
contagem reais. Sem dado confirmado (`GOOGLE_REVIEWS_MANUAL = null`, ou consulta
com falha), aparece só "Ver avaliações no Google".

A copy dos blocos evita preço, exame específico, teste gratuito e condição
comercial: esses pontos dependem de confirmação da clínica. Quando a oferta for
validada, a resposta de valor do FAQ pode ganhar o link para
`/aparelho-auditivo-preco`.

Até 1211px de largura, o botão flutuante do WhatsApp fica oculto enquanto algum
botão de agendamento, a grade de marcas ou o FAQ está na tela (hook
`useHideWhatsAppFloat`, regra em `src/index.css`), para não cobrir botões e links.
