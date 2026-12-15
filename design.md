# Design: Krishna Singoju Photography

The locked brand system derived from `Krishna Singoju Photography Brand Guide.html` and `Logo.png`. All pages share this system.

## System
- Genre: editorial
- Shape of the first page: Portfolio Grid
- Theme: brand (vibe: "warm golden-hour editorial heirlooms")
- Axes: light/high-contrast-serif/warm · posture: committed

## Tokens
`css/tokens.css` is the source of truth. Key brand roles:
- Ivory Cream (`#F7F0E4`) dominant page background (`--color-paper`)
- Warm Alabaster (`#FFFBF3`) quiet header/form surface (`--color-paper-2`)
- Soft Sandstone (`#D9C4A8`) frame mats and soft rules (`--color-paper-3`, `--color-rule-soft`)
- Kumkum Maroon (`#6B1F2A`) display heads, primary CTA, and contrasting Studio block (`--color-accent`)
- Antique Gold (`#B8893B`) 1px hairlines, arch frames, and corner motif (`--color-rule`)
- Deep Gold (`#8A6420`) readable captions and secondary labels (`--color-muted`)
- Warm Espresso (`#2B211C`) body text and dark mast footer (`--color-ink`)
- Temple Green (`#3F5B4F`) availability and confirmation states (`--color-success`)
- Display: `Cormorant Garamond` (500, 500 italic, 600)
- Body & controls: `Jost` (400, 500, 600), sentence case, untracked

## Controls
- Primary: solid Kumkum Maroon fill (`#6B1F2A`), sharp `0px` corners, `48px` height, sentence-case `Jost` 500
- Secondary: Kumkum Maroon text with `1px solid #B8893B` underline or `1px` hairline border, same sharp geometry

## Motion
- Character: calm; one scroll reveal (`transform` and `opacity` only), static images on hover, instant `:focus-visible` ring, full `prefers-reduced-motion: reduce` fallback.

## Exports
`css/tokens.css` and `css/base.css` imported at the top of `css/style.css`.
