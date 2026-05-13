# Draims — projectstructuur

Deze map beschrijft de vaste indeling van de Draims-website (Next.js App Router). Nieuwe pagina’s, data en assets volgen dezelfde lagen.

## Repository (hoofdmap)

```text
draims/
├── app/                 # Routes, layouts en globale styles
├── components/          # Herbruikbare UI (shell, kaarten, formulieren)
├── lib/                 # Data, types en domeinlogica (geen JSX)
├── public/              # Statische bestanden (images, provincies)
├── scripts/             # Build- en data-scripts (npm run data:*)
├── agents/              # Redactie- en onderhoudsprompts voor agents
├── docs/                # Projectdocumentatie (deze structuur)
├── backup/              # Lokale snapshots; geen onderdeel van de live site
├── AGENTS.md            # Agent-regels (Next.js)
├── package.json
└── next.config.ts
```

## `app/` — routes

Elke map met `page.tsx` is een URL. Dynamische segmenten staan tussen `[slug]`.

```text
app/
├── layout.tsx, globals.css, page.tsx
├── uitjes/                    # /uitjes + budget-subpagina’s
│   ├── onder-25/
│   ├── onder-75/
│   └── onder-100/
├── hondvriendelijk/           # /hondvriendelijk + thema’s
│   ├── wandelroutes/
│   ├── restaurants/
│   ├── hotels/
│   └── pensions/
├── provincies/                # Overzicht alle provincies
├── provincie/[slug]/          # Provincie-detail (SSG)
├── wellness/
├── weekendjes-weg/
├── deals/
├── blog/
├── contact/
├── over-draims/
├── privacybeleid/
└── affiliate-disclaimer/
```

**Layout:** hub-pagina’s (uitjes, hondvriendelijk, deals, blog, over) gebruiken `max-w-7xl mx-auto px-page`. Lange tekst via `ContentArticle` met `layout="hub"` waar nodig.

## `components/` — UI

Alleen presentatie en samenstelling; geen losse bedrijfsdata. Voorbeelden: `SiteChrome`, `ThemeMinimalCard`, `ThemeImageCard`, `ContentArticle`, `HondCollection`.

## `lib/` — data en helpers

- Hub-kaarten: `uitjes-hub-cards.ts`, `hondvriendelijk-hub-cards.ts`
- Provincies: `province-pages.ts`, `home-featured-provinces.ts`
- Hond: `hondvriendelijk-data.ts`, `hondenpensions-*.ts`
- Budget / wellness: `uitjes-budget-data.ts`, `wellness-providers-data.ts`
- Zoeken: `site-search-documents.ts`

Gegenereerde bestanden (bijv. `hondenpensions-osm.generated.ts`) alleen via `scripts/` bijwerken.

## `public/`

```text
public/
├── hero.jpg
├── images/home/       # Home- en budget-sfeer
├── images/hond/       # Hond-hubkaarten (+ ATTRIBUTION.txt)
└── provinces/         # Provincie-hero’s (+ ATTRIBUTION.txt)
```

## `scripts/`

- `build-hondenpensions-data.mjs` — `npm run data:pensions`

## `agents/`

Prompts per onderwerp (SEO, provincies, pensions OSM, wellness, enz.). Geen runtime-import in de app.

## Waar iets nieuw hoort

| Soort | Locatie |
|-------|---------|
| Nieuwe pagina / route | `app/<pad>/page.tsx` |
| Herbruikbare UI | `components/` |
| Lijsten, types, API-helpers | `lib/` |
| Afbeelding | `public/images/...` + bron in `ATTRIBUTION.txt` |
| Eenmalige data-build | `scripts/` + npm-script |
| Agent-instructie | `agents/*.prompt.md` |

## Portfolio (meerdere projecten)

Zie `C:\Users\shani\Projects\STRUCTURE.md` voor de map `Projects/` met Draims naast andere sites en tools.
