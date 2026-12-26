# Stylelab

> One CSS file for content sites. Link stylelab.min.css. No build, no purge, no Tailwind class names.

## Rules models get wrong

- Breakpoints are container queries, not viewport: sm ≥ 28rem (448px), md ≥ 45rem (720px), lg ≥ 64rem (1024px). There is no xl breakpoint.
- `.wrap` centers and sets max-width. `.container` only sets `container-type: inline-size`. Do not put `.container` on every section; it re-scopes type and grids.
- Color is two classes: a hue and a tone. `bg-brand bg-700`, `t-danger t-800`. `dark:bg-300` is optional and only changes the dark tone.
- `sm:hidden` hides at sm and up. `sm:hidden-below` hides below sm.
- Grids need `.grid` and `.sm:equal-3-cols` (2–6 only). Place with `.col-2` and `.col-span-2`.
- Not Tailwind. There is no `flex-col`, `text-center`, `w-full`, `p-4` spacing scale beyond the tokens, or `md:block` override of `.hidden`.

## Docs

- [Cheatsheet](https://simonpadbury.github.io/Stylelab/cheatsheet/): class index
- [Start](https://simonpadbury.github.io/Stylelab/start/): link tag and mental model
- [Tokens](https://simonpadbury.github.io/Stylelab/tokens/): `--th-*` theme overrides
- [Kitchen sink](https://simonpadbury.github.io/Stylelab/examples/kitchen-sink/): copy-paste patterns
- [CSS](https://simonpadbury.github.io/Stylelab/css/stylelab.min.css): the file
