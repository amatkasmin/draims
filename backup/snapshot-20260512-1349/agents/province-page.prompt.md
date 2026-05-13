# Agent-prompt: nieuwe of bijgewerkte provinciepagina (Draims)

Je onderhoudt `lib/province-pages.ts` en de bijbehorende visuals op `/provincie/[slug]`.

## Taken

1. Voeg **alleen** provincies toe die in `lib/provinces-meta.ts` als `ProvinceSlug` bestaan (12 provincies NL).
2. Per provincie vul je in:
   - **`name`**, **`headline`**, **`intro`** (NL, feitelijk over landschap/reizen — geen merkclaims).
   - **`imageSrc`**: gebruik een **stabiele** `images.unsplash.com/photo-…` URL met `?auto=format&fit=crop&w=1400&q=80`. Kies sfeer die bij de provincie past (duinen, meren, bossen, stad & water).
   - **`highlights`**: 3–4 interne links naar `/uitjes`, budgetroutes, `/wellness`, `/weekendjes-weg`, `/hondvriendelijk/…`, `/provincies`.

## Kwaliteit

- Geen dubbele slug-keys; TypeScript `Record<ProvinceSlug, ProvinceRecord>` moet **compleet** blijven.
- Als je een nieuwe hero-foto kiest: check dat de URL werkt en niet hotlink-rot heeft.
- Na wijziging: `npm run build`.

## Homepage-uitlichting

- Welke provincies **prominent op de homepage** staan, staat in `lib/home-featured-provinces.ts` — niet in `province-pages.ts`. Werk dat bij via `agents/home-featured-provinces.prompt.md` (zoekvolume / campagne).

## Hond-tips koppelen

- Wil je tips filterbaar per nieuwe provincie? Update `lib/hondvriendelijk-data.ts` (`provinceSlug`) — gebruik exact de slug uit `provinces-meta.ts`.
