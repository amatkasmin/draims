# Agent-prompt: Hondvriendelijke tips dataset (`lib/hondvriendelijk-data.ts`)

Je onderhoudt redactionele verzamelingen (geen garantie dat plekken honden toelaten).

## Regels

1. Elke tip heeft **provinceSlug** (elke waarde uit `ProvinceSlug` in `lib/provinces-meta.ts`, of `"anders"`).
2. Minimaal **6 tips per categorie** (`wandelroutes`, `hotels`, `restaurants`, `pensions`).
3. **`parking`-array verplicht**: label + `paid` (`true`/`false`/`null`).
4. Titels mogen **generiek** (“hotelketen bij …”) — voeg geen verzonnen merkclaims toe zonder bron.
5. **Pensions met echte bedrijfsnamen** alleen toevoegen na review-check — volg `agents/draims-pensions-research.prompt.md`.

## Na wijzigingen

- Update `lib/site-search-documents.ts` niet handmatig (trekt automatisch uit `HOND_TIPS`).
- Run `npm run build` om routes te verifiëren.
