# Agent: OSM hondenpensions (`npm run data:pensions`)

Je ververst het **OpenStreetMap-register** voor honden-gerelateerde `amenity=animal_boarding` in Nederland.

## Command

```bash
npm run data:pensions
```

Genereert `lib/hondenpensions-osm.generated.ts` met provincie via **Nominatim reverse** (±1 req/s).

## Filters (script)

- Hond-relevant: `animal_boarding` bevat `dog`, of naam bevat duidelijke hond-term.
- Uitsluiten: katten-only zonder hond, paardenpension zonder hond, politie training.

## Juridisch / kwaliteit

- OSM is **ODbL** — houd de copyright-footer in de UI synchroon.
- OSM is onvolledig: combineer altijd met redactionele tips (`HOND_TIPS` pensions-agent).

## Workflow

1. Run het script lokaal (duurt ~tientallen seconden door rate limits).
2. Controleer diff op vreemde imports of parsing-fouten.
3. `npm run build`.
