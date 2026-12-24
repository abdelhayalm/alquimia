# Álquimia design system

## Direction
An Egyptian Arabic school with the character of a cultural meeting place. Version 5.1 follows the Álquimia brand kit of 3 December 2026 (palette.md, fonts.md, logo/). Prioritize clear membership choices and a comfortable mobile reading experience.

## Tokens
Only palette colours, with opacity for hairlines. No gradients, no extra golds.
- Gypsum white #F2EAD6: the main ground, and text on dark colours.
- Carbon black #1A1A1A: text; hero, footer and dark panels.
- Egyptian blue #2E5A8A: educator section, feature card, second heading line, links, control borders.
- Sun gold #EBB02A: logo, highlights on carbon, hairlines. Never text on gypsum.
- Red ochre #B8362C: the primary call to action and form errors only. It is the one accent.
- Cinzel 700: h1 and h2. Marcellus: h3, second lines, prices. Inter: body and labels. Emphasis is colour, not italics.
- Scheherazade New 600: all Arabic. Minimum text size 12px.
- Fonts are self-hosted subsets in `assets/fonts/` (SIL OFL). Arabic outside U+0621-0652 and common punctuation needs a new subset.
- Logos are the kit files, unmodified: `alquimia-horizontal-color` (no accent) and `alquimia-stacked-color` (Á).
- `brand.css` is loaded last and owns the palette, type and motion.
- Actions: 12px corners, controls: 10px, panels/images: 16px. Circles are reserved for the learning-map concept.
- Actions: minimum 48px; compact touch controls: minimum 44px. Visible keyboard focus; selected control borders sit against the control.

## Interaction
No decorative arrows, ornamental numbering, glossy fills, heavy button shadows, scroll pinning, or continuously running decorative animations. Actual ordered learning steps retain their numbers. Keep calls to action centered, with gold primary actions and quieter outlined secondary actions. Hover lift is at most 2px and restricted to fine pointers.

Short once-only entrances (`brand.js`) use opacity and transform, last 300ms; the learning map grows from its centre outwards. They respect reduced motion, including preference changes while the page is open. Content is always visible if JavaScript or animation fails. Tabs, navigation and the signup dialog work with keyboard and touch.

## Mobile
Center hero and section headings; keep extended prose and form labels aligned for reading. Keep the learning map as a center circle followed by four circles in two columns. Use a compact menu panel, readable type and comfortable form controls. Check 320, 390, 768 and desktop widths whenever browser tooling permits.

## Integration boundaries
Preserve all four payment routes, prices, signup fields, signed Google receiver, and manual payment confirmation/community invitation. No payment or personal signup is required for a design verification.

## References applied
Hapi Website Design and Development Toolkit v1.1: START-HERE and WORKFLOW, Frontend Design, Review Animations, Web Quality Accessibility, and Webapp Testing. Their guidance is adapted to this existing HTML/CSS/JavaScript project.
