# Portfolio v3 — Luiz Barros

Vite + React + TypeScript, plain CSS (tokens mirror the Figma variables). `npm i && npm run dev`.

- Copy and config: `src/content.ts` (timings, links, FAQ, typewriter words). Contact links marked TODO.
- Placeholders: Block03 background (Work card images are real since v1.4.0).
- Contact e-mail: removed from Block09 for now; the footer icon reads `VITE_CONTACT_EMAIL` at build time (empty -> `#`).
- Fonts via npm (Geist, Geist Mono, Source Serif 4 Italic).

## v1.1.0 — Design System mapping

| Site element | DS component (OMN1-DS) | Notes |
|---|---|---|
| Header menu, CTAs, footer nav, contact links | `ButtonCTA` (Figma 6:9388, `packages/ui-web/src/components/button-cta`) | size SM/MD × variant Neutral/Inverse × appearance Solid/Outlined/Ghost; states via CSS. Colours come from `--t-*` semantic tokens per theme (dark/light) |
| Footer social buttons | `ButtonIcon` | local `.iconbtn` approximation, not yet moved to the DS matrix |
| FAQ list | `Accordion` pattern | 300ms ease-out |
| Icons | `@omn1/icons` (Lucide) | ArrowUpRight, Plus, Minus, CheckCheck |

Dark-mode Surface/Neutral/{VerySubtle,Medium,Strong} come from the DS ramp (`Key.Neutral`, Dark.json). Only Opacity/Inverse/Subtle (dark) is inferred.
Build the single-file artifact: `npx vite build -c vite.artifact.config.ts && python3 -I scripts/assemble.py .`
