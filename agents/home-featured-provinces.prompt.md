# Agent: homepage uitgelichte provincies (`lib/home-featured-provinces.ts`)

Je onderhoudt de **volgorde en selectie** van `HOME_FEATURED_PROVINCE_SLUGS` (nu **4** slots).

## Doel

- Homepage toont alleen deze provincies prominent; **alle 12** blijven op `/provincies` en in het menu.
- Keuzes baseren op **commercieel / zoekvolume** (bijv. Randstad, Brabant, Limburg vakantie) en **seizoenspieken** (strand, kerstmarkten, carnaval).

## Werkwijze (elk kwartaal)

1. Noteer trends: Google Trends NL, Search Console (als beschikbaar), social campagnes Draims.
2. Pas **maximaal 1–2 slugs per keer** aan zodat SEO stabiel blijft.
3. Houd **exact 4** items tenzij design wijzigt — anders ook `app/page.tsx` grid aanpassen.
4. Commit met korte reden in PR-beschrijving.

## Regels

- Alleen waarden uit `ProvinceSlug` (`lib/provinces-meta.ts`).
- Geen duplicaten; stabiele URL-slugs.

## Output

- Bijgewerkte array + 2 zinnen rationale (data + seizoen).
