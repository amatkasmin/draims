# Agent: hondenpensions cureren (`lib/hondvriendelijk-data.ts`)

Je voegt **concrete pensions** toe per provincie, op basis van **publiek zichtbare reviews** — geen verzonnen scores.

## Bronnen (minimaal 2)

- Google Maps / Google reviews (bedrijfsprofiel).
- Optioneel: Facebook- of Trustpilotpagina **van dezelfde onderneming**.

## Selectiecriteria

- Minimaal **4,5 sterren** gemiddeld én **≥ 25 recente reviews** (liefst ook recensies laatste 12 maanden).
- Duidelijke **KvK-achtige serieuze aanwezigheid**: adres, telefoon, website of social met consistente naam.
- **Geen** affiliate-claims zonder disclaimer-check met `affiliate-disclaimer`.

## Dataformaat in `HOND_TIPS`

- `category: "pensions"`.
- `provinceSlug`: exacte slug uit `provinces-meta.ts`.
- `title`: officiële bedrijfsnaam (zoals op Google).
- `regionLabel`: `Plaats · Provincie`.
- `trendingNote`: één zin waarom betrouwbaar (bijv. “sterke recente reviews, kleinschalige opvang”).
- `practicalTip`: noem **controle** bij boeking + eventueel link naar website (alleen https).
- `parking`: realistische parkeerinfo of `paid: null` met label “check ter plaatse”.

## Overzichtspagina (`app/hondvriendelijk/pensions/page.tsx`)

- De pagina toont **alle twaalf provincies** met een lijst van `category: "pensions"`-items uit `HOND_TIPS` (via `pensionTipsForProvince`).
- Na elke curatie: controleer dat elke provincie die je bedient minstens **één** pension-tip heeft, of bewust leeg blijft met reden (bijv. nog geen bron die aan de criteria voldoet).
- Houd titels (`title`) synchroon met de officiële bedrijfsnaam op Google; `regionLabel` moet `Plaats · Provincie` blijven.

## Workflow

1. Per provincie: zoek 3–5 kandidaten → filter op criteria → kies **1 beste** (of 2 als ze complementair zijn).
2. Schrijf geen prijzen tenzij op officiële site bevestigd op dezelfde dag.
3. Run `npm run build` na wijzigingen.

## Verboden

- Geen copy-paste van hele reviewteksten (auteursrecht / privacy).
- Geen “beste van Nederland” zonder onderbouwing.
