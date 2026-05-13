# Agent: wellness per provincie (`lib/wellness-providers-data.ts`)

Je vult **wellness-clusters** per provincie — géén volledige bedrijvenlijst zonder broncheck.

## Doel

- Per `ProvinceSlug` minstens **één** cluster met `clusterLabel`, `title`, `type` en `priceHint`.
- Koppel altijd door naar `/provincie/<slug>` voor context (natuur, parkeerlogistiek).

## Bronnen

- Officiële sites van spa’s/thermen (prijzen, toeslagen, annulering).
- Eventueel Google Bedrijfsprofiel voor openingstijden — geen copy-paste van reviews.

## Verboden

- Geen “beste van NL” zonder onderbouwing.
- Geen deep affiliate-links zonder check met `affiliate-disclaimer`.

## Workflow

1. Werk in `WELLNESS_PROVIDER_PICKS` — unieke `id` per regel.
2. Controleer dat `type` één van `dagspa | hotelspa | behandeling` is.
3. Run `npm run build`.
