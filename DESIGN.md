# Design System — Dra. Marcela Fontes | Estética Avançada

**Editorial Direction:** Luxury Beauty Editorial  
**Structure Lock:** All layouts strictly preserve the approved wireframe geometry, section sequence, and positioning.

---

## 1. Visual Theme & Atmosphere

The visual identity evokes a quiet, private aesthetic clinic in Santa Cruz da Serra: warm parchment surfaces, dark espresso typography, restrained terracotta accents, and editorial hairlines replacing heavy card clutter.

**Core Principles:**
- Crisp architectural separation using `1px` Nude hairlines (`rgba(214, 162, 126, 0.45)`) instead of drop shadows or rounded bento boxes.
- Photographic portraits with dark studio backgrounds sit inside light **Off-white (`#FAF4EC`)** containers so subjects stay sculpted and prominent.
- Micro-interactions rely exclusively on GPU-friendly transitions (`transform`, `opacity`, `color`, `border-color`, `background-color`) with `cubic-bezier(0.16, 1, 0.3, 1)` easing.

---

## 2. Color Palette & Semantic Roles

| Token Name | Hex / Value | Role |
|---|---|---|
| **Espresso** | `#42261B` | Primary display ink, primary CTA on light surfaces, dark finale band |
| **Chocolate** | `#5C341F` | Secondary editorial body ink, dark review/footer band surface |
| **Terracota** | `#C47849` | Editorial eyebrows, step numerals (`tabular-nums`), directional arrows, focus rings |
| **Nude** | `#D6A27E` | `1px` hairlines, muted eyebrow labels on dark surfaces, secondary borders |
| **Champagne** | `#F3E1CE` | Warm secondary surface band, trust strip, consultation card surface |
| **Off-white** | `#FAF4EC` | Primary page canvas, Hero light surface, light text on dark bands |

**Strict Boundaries:**
- Zero glassmorphism (`backdrop-blur`) on sticky navigation or overlays.
- Zero multi-stop neon gradients or synthetic drop shadows.
- Zero non-palette colors outside standard `rgba` alpha derivations of the 6 tokens above.

---

## 3. Typography & Hierarchy

- **Display Serif:** `"Cormorant Garamond"` (weights `400`, `500`, `600`) — `text-wrap: balance`, tight editorial leading (`1.02`–`1.2`), optical negative tracking (`-0.02em` on H1, `-0.015em` on H2).
- **Body & UI Sans:** `"DM Sans"` (weights `400`, `500`, `600`) — `text-wrap: pretty` for body copy, `max-width: 65ch` comfortable reading measure, `font-variant-numeric: tabular-nums` on step indices, procedure counts, and metrics.

| Class | Mobile | Desktop (`>= 1024px`) | Weight |
|---|---|---|---|
| `.h1-editorial` | `42px / 1.04` | `58px / 1.02` | `500` |
| `.h2-editorial` | `34px / 1.10` | `42px / 1.08` | `500` |
| `.h3-editorial` | `24px / 1.20` | `28px / 1.15` | `500` |
| `.item-title-editorial` | `22px / 1.20` | `24px / 1.20` | `500` |
| `.eyebrow` | `10px / 1.40` | `10px / 1.40` | `600` (`0.13em` uppercase) |

---

## 4. Layout & Grid Rhythm

- **Container:** `.editorial-container` (`max-width: 1240px`), responsive horizontal gutters (`20px` -> `28px` -> `32px` -> `64px`).
- **Vertical Rhythm:** `.section-py` (`56px` -> `76px` -> `96px`).
- **Grid & Showcase Rhythm:** `12`-column editorial grid on desktop (`lg:grid-cols-12`), asymmetric `7/5` Hero split, generous `2-column` photo-first procedure grids (`aspect-[16/11]`), and featured horizontal splits for odd counts (`1 + 2`).
- **Background Depth:** Soft tonal radial ambient layering (`.surface-hero-editorial`, `.surface-champagne-ambient`, `.surface-offwhite-ambient`, `.surface-chocolate-ambient`, `.surface-espresso-ambient`) using strictly `#FAF4EC`, `#F3E1CE`, `#D6A27E`, `#C47849`, `#5C341F`, and `#42261B`.

---

## 5. Components & Interaction Craft

- **Header:** Solid `#FAF4EC` surface with hairline divider that subtly intensifies on scroll (`isScrolled`), single-row desktop nav with crisp `2px` Terracota active underline, and `44px+` touch targets on mobile.
- **Buttons (`ActionButton`):** Pill radius (`rounded-full`), `48px`–`50px` height, tactile `active:translate-y-px` press feedback, and `180ms` directional arrow translation (`group-hover:translate-x-1`).
- **Procedure Showcase Cards (`ProcedureRowList`):** Full-width visual cards (`card-editorial-surface`) featuring large `aspect-[16/11]` imagery, clear `01`–`09` editorial indices, concise descriptions, and an unmistakable high-contrast internal CTA button (`Ver procedimento`) for immediate click affordance.
- **Media Frames (`EditorialMediaFrame`):** Subtle inset hairline ring around photography (`ring-1 ring-inset ring-[#D6A27E]/25`) and refined architectural editorial frames on reserved slots.
- **FAQ Accordion (`FaqAccordion`):** Smooth CSS Grid height transition (`grid-template-rows: 0fr -> 1fr`) respecting `prefers-reduced-motion`, keeping semantic ARIA attributes intact.
- **Forms (`ContactForm`):** Clear focus border transitions, inline alert indicators, Brazilian phone mask, and zero-server WhatsApp handoff.
