# Álquimia design system

## Direction
An Egyptian Arabic school with the character of a cultural meeting place. Version 5 applies the current brand kit: the vector pyramid-and-book emblem, Solar Gold with Lapis Blue, Midnight surfaces and Papyrus reading surfaces. Prioritize clear membership choices and a comfortable mobile reading experience.

## Tokens
- Midnight #111827: header, hero, dark panels and primary dark actions. Deep midnight #0b1120: footer.
- Solar Gold #E0A928: primary action, selected controls and accents on dark surfaces.
- Lapis Blue #28558A: readable accents on papyrus (eyebrows, italic heading lines, links, focus rings).
- Papyrus #F2EAD6 and ivory #FAF6EC: reading surfaces. Lines #E2D6BB.
- Logos: `assets/alquimia-horizontal.svg` (header, footer, checkout), `assets/alquimia-stacked.svg` (hero), `assets/favicon.svg`, `assets/alquimia-og.jpg` (social preview). Vector paths and flat fills are the supplied originals; do not recolour them.
- `brand.css` is loaded last and owns the palette; older sheets were re-toned to the same palette.
- Georgia: editorial headings; Arial/Helvetica: interface and reading copy. Do not add font downloads merely for decoration.
- Actions: 12px corners, controls: 10px, panels/images: 16px. Circles are reserved for the learning-map concept.
- Actions: minimum 48px; compact touch controls: minimum 44px. Visible keyboard focus; selected control borders sit against the control.

## Interaction
No decorative arrows, ornamental numbering, glossy fills, heavy button shadows, scroll pinning, or continuously running decorative animations. Actual ordered learning steps retain their numbers. Keep calls to action centered, with gold primary actions and quieter outlined secondary actions. Hover lift is at most 2px and restricted to fine pointers.

Short once-only entrances (`brand.js`) use opacity and transform, last 300ms; the learning map grows from its centre outwards. They and respect reduced motion, including preference changes while the page is open. Content is always visible if JavaScript or animation fails. Tabs, navigation and the signup dialog work with keyboard and touch.

## Mobile
Center hero and section headings; keep extended prose and form labels aligned for reading. Keep the learning map as a center circle followed by four circles in two columns. Use a compact menu panel, readable type and comfortable form controls. Check 320, 390, 768 and desktop widths whenever browser tooling permits.

## Integration boundaries
Preserve all four payment routes, prices, signup fields, signed Google receiver, and manual payment confirmation/community invitation. No payment or personal signup is required for a design verification.

## References applied
Hapi Website Design and Development Toolkit v1.1: START-HERE and WORKFLOW, Frontend Design, Review Animations, Web Quality Accessibility, and Webapp Testing. Their guidance is adapted to this existing HTML/CSS/JavaScript project.
