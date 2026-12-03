# Study desk tokens

Personal study tool for rebuilding supervisory-exam skill. Practice items are original. Never call them official government questions.

Character: quiet, exact, slightly warm. World: civil-service desk, paper, graphite, brass lamp. One primary action per screen. Hierarchy before decoration. Richness only in the accuracy chart and, later, a Three.js solid on abstract lessons. The shell does not mount that scene.

## Color

| Token | Light | Dark |
| --- | --- | --- |
| paper | `#f4f0e6` | `#141210` |
| ink | `#1c1915` | `#ebe6dc` |
| graphite | `#5c564c` | `#a39e93` |
| line | `#e4ddd0` | `#2c2823` |
| brass | `#8a5a2a` | `#d4a574` |

Dark mode is the `dark` class on `html`. Default is light. Do not follow `prefers-color-scheme`.

CSS variables: `--paper`, `--ink`, `--graphite`, `--line`, `--brass`. Tailwind colors: `bg-paper`, `text-ink`, `text-graphite`, `border-line`, `border-brass`, `bg-brass`.

## Type

- Public Sans: all UI. `next/font/google`, CSS variable `--font-public-sans`, Tailwind `font-sans`.
- Source Serif 4: lesson titles and passage text only. CSS variable `--font-source-serif`, Tailwind `font-serif`.
- Do not use Geist, Inter, Arial, purple gradients, glow, glass, emoji labels, or gradient text.

## Signature

The current lesson title carries a 2px brass underline: `border-b-2 border-brass` on the title, not on the page width.

## Space

4px grid. Use 4, 8, 12, 16, 24, 32. One primary button per screen. No card inside a card. No row of equal-weight metric cards.

## Persistence

`localStorage` only. Keys use the prefix `exam-practice:`. Typed access goes through `ProgressStore` in `src/lib/storage.ts`.

## Figures

`VisualDescriptor.mode === "three"` is a later React Three Fiber scene. Until that worker lands, show the descriptor in words. Do not invent a second brand.
