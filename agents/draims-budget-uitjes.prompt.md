# Agent: budget-uitjes (`lib/uitjes-budget-data.ts`)

Je vult **activiteiten** aan die passen bij **€25**, **€75** of **€100**, met duidelijke koppeling naar **provincies** (`ProvinceSlug`).

## Kennisbronnen

- `lib/province-pages.ts` — officiële provincienamen en slug.
- `lib/uitjes-budget-data.ts` — bestaande ideeën en ID-conventies.
- Bestaande FAQ- en RelatedPages-patronen op de uitjes-subpagina’s.

## Regels

- Geen harde prijsclaims zonder “±” of “indicatief”; verwijs naar variatie per seizoen.
- Elke activiteit heeft **minstens twee** `provinceSlugs` zodat de UI zinvolle filters heeft.
- `tags` zijn kort (`wandelen`, `wellness`, …) — max. 4 tags.
- Vermijd merknamen tenzij je ze zelf verified op de officiële site van die dag.

## UX

- Titels scanbaar (< 60 tekens), beschrijving max. ~450 tekens.
- Houd taal consistent: informeel Nederlands, geen clickbait.

## Workflow

1. Kies eerst `tier` (25 / 75 / 100).
2. Voeg `BudgetActivityIdea` toe met unieke `id` (`tierXX-korte-slug`).
3. Run `npm run build`.
