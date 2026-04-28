# Design Tokens — Lets Respond Toolkit

This file captures the visual architecture of the Lets Respond website. It documents the color palette, typography, spacing, elevation, and component styles established in the codebase.

## Visual Identity

The design system expresses **authoritative, government-quality communication** through a grounded, earthy palette, generous whitespace, and disciplined typography. The interface should feel **structured, accessible, and South African government-aligned** — never corporate, flashy, or bureaucratic.

## Color Theme

### Strategy: Committed earth tones with amber accent

An earthy forest-green base carries 40-50% of the visual surface, establishing institutional authority. Warm cream backgrounds maintain approachability. Amber provides purposeful contrast for calls-to-action and highlights without overwhelming the palette. Neutrals are tinted toward olive, avoiding stark black/white.

### Palette

```css
/* Primary — Forest Green (institutional authority) */
--clr-forest: oklch(0.35 0.06 145);
--clr-forest-light: oklch(0.45 0.07 145);
--clr-forest-muted: oklch(0.50 0.05 145);

/* Secondary — Earth Brown (grounded, practical) */
--clr-earth: oklch(0.38 0.04 60);
--clr-earth-warm: oklch(0.45 0.06 55);
--clr-earth-light: oklch(0.55 0.05 55);

/* Accent — Amber (attention, CTAs) */
--clr-amber: oklch(0.65 0.14 70);
--clr-amber-deep: oklch(0.55 0.13 65);

/* Accent — Muted Teal (information, diversity) */
--clr-teal: oklch(0.55 0.08 185);
--clr-teal-muted: oklch(0.50 0.06 185);

/* Foundation — Warm Cream (backgrounds) */
--clr-cream: oklch(0.94 0.02 110);
--clr-cream-deep: oklch(0.90 0.03 110);
--clr-cream-dark: oklch(0.85 0.04 110);

/* Neutral scale — olive-tinted, no pure black/white */
--clr-neutral-50: oklch(0.97 0.005 110);
--clr-neutral-100: oklch(0.93 0.01 110);
--clr-neutral-200: oklch(0.87 0.015 110);
--clr-neutral-300: oklch(0.78 0.02 110);
--clr-neutral-400: oklch(0.65 0.02 110);
--clr-neutral-500: oklch(0.55 0.02 110);
--clr-neutral-600: oklch(0.45 0.02 110);
--clr-neutral-700: oklch(0.38 0.02 110);
--clr-neutral-800: oklch(0.30 0.02 110);
--clr-neutral-900: oklch(0.22 0.015 110);
```

### Color Usage

- **Main surfaces**: `clr-cream` (body), `clr-forest` (header/footer)
- **Borders & dividers**: `clr-neutral-200` to `clr-neutral-300`
- **Body copy**: `clr-neutral-700`
- **Secondary copy**: `clr-neutral-500` to `clr-neutral-600`
- **Primary actions**: `clr-forest-light` or `clr-amber` depending on context
- **Hover states**: slightly darker variant of base color
- **Focus indicators**: `clr-amber` outline

## Typography

### Font Stack

```
Serif: Source Serif 4, Georgia, serif   (headings)
Sans: Source Sans 3, system-ui, sans-serif   (body text)
```

### Type Scale (modular ratio ~1.25)

| Token | Size (rem) | Line Height | Usage |
|---|---|---|---|
| xs | 0.75 | 1.5 | Small labels, meta text |
| sm | 0.875 | 1.6 | Body copy |
| base | 1 | 1.7 | Default body text |
| lg | 1.125 | 1.7 | Enhanced body, intro paragraphs |
| xl | 1.25 | 1.5 | Small headings |
| 2xl | 1.5 | 1.4 | Section headings (H3) |
| 3xl | clamp(1.75, 2vw + 1rem, 2.25) | 1.3 | Major headings (H2), fluid scaling |
| 4xl | clamp(2, 3vw + 1rem, 3) | 1.2 | Hero headings (H1), fluid scaling |
| 5xl | clamp(2.5, 4vw + 1rem, 4) | 1.1 | Rare oversized display (hero only) |

### Hierarchy Rules

- **H1**: max 3 lines, tight line-height (1.1–1.2), serif, bold
- **H2**: serif, semibold, section divider accent bar (48×3px amber) below
- **H3**: serif, semibold, for card headings and subsections
- **Body**: sans, 1.7 line-height, max-width 68ch for readability
- **Labels/caps**: sans, uppercase, letter-spacing 0.1em, small size (0.75rem)

## Spacing & Layout

### Base Space Unit: 4px

Spacing follows a limited set of values for consistency:

| Token | Spacing | Typical Usage |
|---|---|---|
| 1 | 4px | Tight gaps, icon to text |
| 2 | 8px | Small padding, button internal |
| 3 | 12px | Moderate gaps |
| 4 | 16px | Standard section padding (mobile) |
| 6 | 24px | Between cards, headings spacing |
| 8 | 32px | Section padding, larger gaps |
| 12 | 48px | Desktop section padding |
| 16 | 64px | Generous section dividers |
| 24 | 96px | Full-page break spacing |

### Container System

```
Default container: max-w-7xl (≈1280px) with px-4 md:px-6
Content column: max-w-prose or max-w-2xl for text
```

Do not wrap everything in a container. Full-bleed sections (hero, map placeholders) can span the viewport.

### Spacing Rhythm

Vary spacing intentionally rather than applying uniform padding everywhere. Alternate between tight (6px) and loose (16–24px) vertical gaps to establish rhythm.

## Elevation & Surfaces

### Surface Hierarchy

No glassmorphism or blur-based elevation.

- **Flat surfaces**: Cream, white, or neutral backgrounds. Borders only — `1px solid var(--clr-neutral-200)`
- **Raised cards**: Shadow `0 4px 16px oklch(0 0 0 / 0.06)` on hover for interactivity
- **Primary surfaces**: `clr-forest`, `clr-earth` for header/footer and CTA bands

### Borders

1px neutral borders (`var(--clr-neutral-200)`) for card outlines, table borders, dividers. Avoid heavy borders. No left/right accent borders.

## Components

### Buttons

**Primary (`btn-primary`)**
- Background: `var(--clr-forest-light)`
- Text: `oklch(0.95 0.01 110)` (near-white)
- Padding: 10px 24px
- Font: Sans, 0.9rem, 600 letter-spacing 0.02em
- Hover: `var(--clr-forest)` + translateY(-1px)
- Active: translateY(0)

**Secondary (`btn-secondary`)**
- Background: transparent
- Text: near-white (on dark) / `var(--clr-forest` (on light)
- Border: 2px solid `oklch(0.80 0.02 110)`
- Hover: border `var(--clr-amber)`, slight amber tint overlay

**CTA Amber (`btn-amber`)**
- Background: `var(--clr-amber)`
- Text: `var(--clr-forest)` dark
- Used on dark backgrounds (footer, hero overlays)
- Hover: lighter amber

### Cards

**Feature card**: White, border `neutral-200`, hover border `neutral-300` + shadow. Internal padding: p-6 md:p-8. Icon circle with colored background (`var(--clr-forest-light)` or variant), white icon.

**List item**: White/neutral-50 background, border-bottom instead of card wrapper. Leading colored circle icon (3px, colored). Hover: `neutral-50` background.

### Tables

Full-width borders `neutral-200`. Header: `clr-forest` background, white text, uppercase labels with letter-spacing. Even rows: `neutral-50` background.

### Section Labels

`.section-label` — uppercase, 0.75rem sans, letter-spacing 0.1em, color `var(--clr-olive-light)`. Placed above H2 headings.

### Section Divider Accent

`.section-accent` — width 48px, height 3px, solid `var(--clr-amber)`. Always below H2, above body copy.

### Section Backgrounds

Alternate:
- Light: `var(--clr-cream)`
- White-tinted: `var(--clr-neutral-50)`

Never pure white.

## Motion & Interaction

- Transitions: `0.15s ease-out` for color, `0.2s ease-out` for borders/shadows
- No animated layout properties (width, height)
- No bounce or elastic curves
- Respect `prefers-reduced-motion` — transitions reduced to 0.01ms

## Copy & Language Tone

- **Formality**: Government-appropriate, not bureaucratic. Use active voice.
- **Length**: Every word earns its place. No intros that repeat the title.
- **Punctuation**: No em dashes. Use commas, colons, semicolons, periods, parentheses.
- **Government alignment**: Formatting conventions (uppercase labels, numbered lists, hierarchical headings) reflect South African government communication standards.

## Component Inventory

| Component | File | Notes |
|---|---|---|
| Header | src/components/Header.tsx | Utility bar + main navigation, mobile menu |
| Footer | src/components/Footer.tsx | Institutional footer |
| Hero Section | app/page.tsx | Dark forest gradient background |
| Feature Card | app/page.tsx | `p-6 md:p-8`, border, hover shadow |
| Resource List Item | app/page.tsx | Border-bottom, leading circle icon |
| Numbered Objective Item | app/page.tsx | Large numbered list layout, amber number |
| Map Placeholder | app/page.tsx | Neutral card with centered icon placeholder |

## Conventions for New Pages

- Use `max-w-7xl mx-auto px-4 md:px-6` as page container
- Section labels + accent bars for every H2 section
- Alternate section backgrounds (cream / neutral-50)
- Use existing color variables (no arbitrary hex values)
- Avoid nested cards — use border separation instead
- Keep body copy width ≤ 68ch via `max-w-prose` or `max-w-2xl`
