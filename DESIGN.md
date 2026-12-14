---
name: Status Green Solutions
description: A calm, light clinical-software look — cool off-white ground, one deep brand green, a dark forest band, and status chips that mean something — built for Canadian hospital leadership.
colors:
  paper: "#f5f7f6"
  surface: "#ffffff"
  mint: "#eaf2ee"
  primary-tint: "#e6eeea"
  ink-strong: "#0b1814"
  ink: "#12201b"
  body: "#3e4f48"
  muted: "#4a5a54"
  subtle: "#5a6b64"
  line: "#dce4e0"
  line-soft: "#e8eeeb"
  line-strong: "#b9ccc4"
  line-dashed: "#9db5ab"
  primary: "#0f5c46"
  primary-hover: "#0a3f30"
  signal: "#22a863"
  signal-ring: "#d3efdf"
  ok-ink: "#136b43"
  ok-bg: "#e3f5eb"
  info: "#2f7db8"
  info-ink: "#0f4e7a"
  info-bg: "#e4eff8"
  forest: "#0e2a22"
  forest-raised: "#17402f"
  forest-ink: "#e8f1ed"
  forest-muted: "#b8cec5"
  neon: "#3ddc84"
  neon-soft: "#7fd9a8"
  neon-pale: "#bff0d3"
  on-primary-muted: "#d6ede2"
  on-primary-link: "#e5fff0"
typography:
  display:
    fontFamily: "Poppins, Jost, Futura, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5.4vw, 3.75rem)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  heading:
    fontFamily: "Poppins, Jost, Futura, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3.8vw, 2.5rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  card-title:
    fontFamily: "Poppins, Jost, Futura, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Poppins, Jost, Futura, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Jost, Futura, system-ui, sans-serif"
    fontSize: "1rem–1.25rem"
    fontWeight: 400
    lineHeight: 1.6
  ui:
    fontFamily: "Jost, Futura, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
  eyebrow:
    fontFamily: "Jost, Futura, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    letterSpacing: "0.14em"
    textTransform: uppercase
  label:
    fontFamily: "Jost, Futura, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
rounded:
  sm: "8px"
  md: "10px"
  lg: "14px"
  xl: "16px"
  2xl: "20px"
  full: "999px"
---

# Design System: Status Green Solutions

## Overview

**Creative North Star: "Built for Canada"**

The site reads like well-made clinical software: a cool off-white ground, plenty of air, one deep brand green carrying every action, and a single dark "forest" band for rhythm. The story it tells is the Canadian gap. EMRs are built for the U.S., and Status Green makes them work here. The hero headline acts that out by cycling through provinces and landing on "Canada."

The tone is controlled, precise and calm, as a hospital-IT audience expects. Confidence comes from structure, clear status language and specific claims. Loud colour, illustration and hype play no part in it.

**Key characteristics:**
- Cool off-white `paper` ground, with white `surface` bands to separate sections.
- One brand green (`primary`) for buttons, links, eyebrows and the contact panel.
- One dark `forest` band (How we work), plus dark cards for the ready-made solutions.
- Status chips with real meaning: green means ready or available, blue means built to order.
- A green status dot as the brand mark in the nav and footer, echoing the company name.
- Poppins headings over Jost text. Poppins is the face of the "status: green" wordmark itself, so every header speaks in the logo's voice; Jost is a quieter geometric sans for reading.
- Flat surfaces separated by hairline borders, with one soft shadow (the hero status card).

## Colors

All colours are theme tokens in `src/style.css` (`@theme`). Use the token class (`bg-primary`, `text-body`, `border-line`) and never a raw hex value.

### Brand green
- **Primary** (`{colors.primary}`): primary buttons, links, eyebrows on light grounds, and the contact panel fill. `primary-hover` is its hover state, and `primary-tint` is the hover fill for ghost buttons.
- **Signal** (`{colors.signal}`): the status dot, used as the brand mark in the nav (with a `signal-ring` halo) and footer, and inside "Ready to deploy" chips.

### Neutrals (light)
- **Paper** (`{colors.paper}`): page background.
- **Surface** (`{colors.surface}`): white bands (audience strip, services) and the hero card.
- **Mint** (`{colors.mint}`): the one tinted card ("Something else?").
- **Ink scale:** `ink-strong` (hero h1), `ink` (default text, headings), `body` (lead paragraphs), `muted` (card copy), `subtle` (meta text, small labels).
- **Line scale:** `line` (section and card borders), `line-soft` (rows inside a card), `line-strong` (ghost-button border), `line-dashed` (the open-ended "And more" card).

### Forest (dark)
- **Forest** (`{colors.forest}`): the How we work band and the solution cards. `forest-raised` is the chip background on it.
- **Text on forest:** `forest-ink` (default), `forest-muted` (body), white for headings.
- **Neon accents on forest only:** `neon` (step rules, chip dot), `neon-soft` (eyebrows, step labels), `neon-pale` (chip text, and the eyebrow on the primary contact panel).

### Status
- **OK:** `ok-bg` and `ok-ink` with a `signal` dot, for "Ready to deploy" and "Available now".
- **Info:** `info-bg` and `info-ink` with an `info` dot, for "Built to order".

### Named rules
**The Status Semantics Rule.** Chip and dot colours always mean something: green is live or ready, blue is custom or to order. Never use them as decoration, and never add a third status colour without a third status.

**The Neon Stays Dark Rule.** The `neon` family appears only on `forest` or `primary` grounds. On light grounds it fails contrast and reads as a gimmick.

**The One Shadow Rule.** Only the hero status card gets a shadow (the `shadow-card` token). Everything else is flat, separated by `line` borders or a change of background band.

## Typography

**Headings:** Poppins 500 only (the wordmark's weight), self-hosted via `@fontsource/poppins/500.css`. Used for every heading level and nothing else.
**Text and UI:** Jost (variable `wght`), self-hosted via `@fontsource-variable/jost`. Text on `forest` and `primary` grounds is set at 450 to offset light-on-dark thinning.

Heading roles are `@utility` classes in `style.css` (`type-display`, `type-heading`, `type-card-title`, `type-title`) that own face, size, weight and tracking; components add only colour. Buttons, labels, ordinals and the large contact email are Jost.

### Hierarchy
- **Display** (`type-display`: Poppins 500, `clamp(2.25rem, 5.4vw, 3.75rem)`, 1.08, -0.025em, balanced): the hero h1 only.
- **Heading** (`type-heading`: Poppins 500, `clamp(1.875rem, 3.8vw, 2.5rem)`, 1.15, -0.02em, balanced): every section h2, the contact panel included.
- **Card title** (`type-card-title`: Poppins 500, 26px, 1.2): solution cards.
- **Title** (`type-title`: Poppins 500, 19px, 1.3): service card and approach step h3s.
- **Eyebrow** (the `eyebrow` utility: Jost 500, 14px, uppercase, 0.14em tracking): the short label above every section heading, coloured `primary`, or `neon-soft` / `neon-pale` on dark grounds.
- **Lead** (Jost 400, 18–20px, 1.55–1.65, `body` colour): the paragraph under a heading.
- **Body** (Jost 400, 16px, 1.6, `muted` colour): card and step copy.
- **Label** (Jost 600, 13px, the `text-label` token): status chips. The hero card kicker uses Jost 500 at 13px with 0.14em tracking, like the eyebrow.
- **Ordinals** (Jost 600, 15px, 0.02em, `neon-soft`): "Step 1"–"Step 4" on the approach. Service cards use icons instead (below).

## Layout

- **Container:** `max-w-[1200px] mx-auto`, with `px-6` padding on mobile and `md:px-8` from tablet up.
- **Vertical rhythm:** sections use `py-20` on mobile and `md:py-28` from tablet up (`md:py-26` for services). The hero is a little tighter.
- **Two-column pattern:** The "What we do" intro pairs a heading column (`flex-[1_1_380px]`) with a content column (`flex-[1_1_480px]`) in a wrapping flex row, so they stack on their own with no breakpoints needed.
- **Icon tiles:** service cards lead with a 44px `rounded-md` tile (`bg-primary-tint`, or `bg-surface` on `mint`) holding a 24px Lucide-style stroke icon in `primary` at 1.75 stroke width, inlined as SVG paths.
- **Card grids:** wrapping flex with `gap-5` and `flex-[1_1_340px]` cards, so they reflow from 3 columns to 2 to 1. Services and approach steps use `flex-[1_1_240px]`, so their four items sit in one row on desktop and two by two on tablet.
- **Band sequence:** paper (hero), surface strip (audience), paper (gap), surface (services), paper (solutions), forest (approach), then the primary contact panel on paper and the footer. Alternate grounds rather than stacking borders.
- **Nav:** sticky, `bg-paper/95` with a backdrop blur. Logo and a single CTA only, no section links.

## Shapes

- `rounded-sm` (8px): nav button, small controls.
- `rounded-md` (10px): hero CTA buttons.
- `rounded-lg` (14px): service cards.
- `rounded-xl` (16px): hero status card, solution cards.
- `rounded-2xl` (20px): contact panel.
- `rounded-full`: status chips and dots.

Button touch targets are at least 44px tall: `min-h-11` on the nav button and `min-h-13` on the hero CTAs. Inline text links (desktop nav, email addresses) are exempt. Focus is a 2px `primary` outline at 3px offset, switching to `neon-pale` on `forest` and `primary` grounds; text selection uses `signal-ring`.

## Components

- **Nav (`TheNav`):** the `sg-logo.svg` logo at `h-13` (`md:h-16`). "Email us" is a primary button in Jost 500 at 15px that jumps to `#contact`; there are no section links or mobile menu.
- **Hero (`TheHero`):** eyebrow, a display h1 whose last line is a slot strip of province names in `primary`, ending on "Canada." (it shows "Canada." straight away under `prefers-reduced-motion`, and screen readers always get "Canada."), a lead paragraph, a primary button plus a ghost button, and the white status card listing products with OK or Info chips.
- **Audience strip (`AudienceStrip`):** white band, a "Trusted by" label in `subtle`, and client logos (only clients confirmed in `PRODUCT.md`).
- **Service cards (`WhatWeDo`):** bordered white cards with ordinal, title and body. The last card is the `mint` "Something else?" card with an email link.
- **Solution cards (`ReadySolutions`):** forest cards with an "Available now" chip and a `neon-soft` line saying where each one is deployed. A dashed-border "And more" card closes the row.
- **Approach steps (`OurApproach`):** an ordered list on forest, each step topped by a 2px `neon` rule.
- **Contact panel (`ContactCta`):** a `primary` panel. The email address itself is the call to action, set large in Jost 500 with a thick underline. There is no form.
- **Footer (`TheFooter`):** one line on paper with the signal dot, "Ontario, Canada" and an auto-updating copyright year.

## Do's and Don'ts

### Do
- **Do** use theme tokens for every colour, radius and font. Add a token to `@theme` before using a new value.
- **Do** keep status colours semantic (The Status Semantics Rule).
- **Do** keep email as the only contact path. "No forms" is part of the voice.
- **Do** write claims only from `PRODUCT.md`'s "Evidence on Hand", and use placeholders instead of invented stats.

### Don't
- **Don't** use `neon` colours on light grounds, or add shadows beyond the hero card.
- **Don't** add gradients, illustrations, emoji or decorative colour. The audience is hospital IT and administration leadership.
- **Don't** add a second dark band next to the forest band. One dark moment per page keeps it meaningful.
- **Don't** bring back the old system (warm paper `#faf8f4`, Plus Jakarta Sans, IBM Plex Mono, the bright-green `#6ae861` highlight band), or the Inter and Space Grotesk pairing that followed it, or the brief Bodoni Moda headings. All have been replaced.
