---
name: Status Green Solutions
description: A calm, light clinical-software look — cool off-white ground, one deep brand green, dark forest moments for proof and process — built for Canadian hospital leadership.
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
  line-strong: "#b9ccc4"
  primary: "#0f5c46"
  primary-hover: "#0a3f30"
  signal-ring: "#d3efdf"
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
    fontFamily: "Poppins, Jost Variable, Futura, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5.4vw, 3.75rem)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Poppins, Jost Variable, Futura, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3.8vw, 2.5rem)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  card-title:
    fontFamily: "Poppins, Jost Variable, Futura, system-ui, sans-serif"
    fontSize: "1.625rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Poppins, Jost Variable, Futura, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Jost Variable, Jost, Futura, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Jost Variable, Jost, Futura, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  contact-email:
    fontFamily: "Jost Variable, Jost, Futura, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)"
    fontWeight: 500
  ui:
    fontFamily: "Jost Variable, Jost, Futura, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
  eyebrow:
    fontFamily: "Jost Variable, Jost, Futura, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    letterSpacing: "0.14em"
  label:
    fontFamily: "Jost Variable, Jost, Futura, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  sm: "8px"
  md: "10px"
  lg: "14px"
  xl: "16px"
  2xl: "20px"
  full: "999px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.ui}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-ghost:
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    padding: "16px 24px"
    height: "52px"
  button-ghost-hover:
    backgroundColor: "{colors.primary-tint}"
  chip-available:
    backgroundColor: "{colors.forest-raised}"
    textColor: "{colors.neon-pale}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "6px 10px"
  card-service:
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "28px"
  card-service-mint:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "28px"
  card-solution:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.forest-ink}"
    rounded: "{rounded.xl}"
    padding: "36px"
  icon-tile:
    backgroundColor: "{colors.primary-tint}"
    textColor: "{colors.primary}"
    rounded: "{rounded.md}"
    size: "44px"
  contact-panel:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.2xl}"
    padding: "72px 56px"
---

# Design System: Status Green Solutions

## Overview

**Creative North Star: "Built for Canada"**

The site reads like well-made clinical software. It has a cool off-white ground, plenty of air, and one deep brand green carrying every action. Dark "forest" moments mark the proof (the solution cards), the process (How we work) and the sign-off (the footer). The story it tells is the Canadian gap: EMRs are built for the U.S., and Status Green makes them work here. The hero headline acts that out by cycling through province names and landing on "Canada." Beside it, a real product screenshot (Advanced Coder View) stands in for illustration.

The tone is controlled, precise and calm, as a hospital-IT audience expects. Confidence comes from structure, real artefacts (client logos, a live product screen) and specific claims. Loud colour, illustration and hype play no part in it.

**Key Characteristics:**
- Cool off-white `paper` ground, with white `surface` bands, framed by hairlines, for the logo strip and the solutions.
- One brand green (`primary`) for buttons, links, eyebrows on light grounds, and the contact panel.
- Forest is the dark material. It appears as the solution cards, the How we work band and the footer, and never as two full-width bands next to each other.
- Neon greens live only on forest or primary grounds, as status dots, step rules and labels.
- Poppins headings over Jost text. Poppins is the face of the "status: green" wordmark, so every heading speaks in the logo's voice.
- Flat surfaces separated by hairline borders or a change of ground, with one soft shadow on the hero screenshot.

## Colors

A cool, green-tinted neutral ramp with one deep brand green, and a dark forest family that carries its own neon accents.

All colours are theme tokens in `src/style.css` (`@theme`). Use the token class (`bg-primary`, `text-body`, `border-line`) and never a raw hex value.

### Primary
- **Status Green** (`primary`): primary buttons, the ghost button's text, eyebrows on light grounds, the hero's slot words, icon glyphs, the focus outline on light grounds, and the contact panel fill.
- **Deep Status Green** (`primary-hover`): the hover state of filled primary buttons.
- **Pale Green Wash** (`primary-tint`): ghost-button hover fill and the service icon tiles.

### Secondary: Forest
- **Forest** (`forest`): solution cards, the How we work band and the footer.
- **Raised Forest** (`forest-raised`): chip backgrounds on forest, and the footer's top border.
- **Forest Ink** (`forest-ink`): default text on forest. Headings on forest are white.
- **Forest Mist** (`forest-muted`): body copy and footer text on forest.

### Tertiary: Neon (dark grounds only)
- **Neon** (`neon`): the 2px rule over each approach step, and the dot inside "Available now" chips.
- **Soft Neon** (`neon-soft`): eyebrows, step ordinals and the proof line on solution cards.
- **Pale Neon** (`neon-pale`): chip text, the "Let's talk" eyebrow on the contact panel, and the focus outline on forest and primary grounds.
- **On-primary Mist** (`on-primary-muted`) and **On-primary Link** (`on-primary-link`): the contact panel's lead paragraph and its email link (which turns white on hover).

### Neutral
- **Paper** (`paper`): page background, and the sticky nav at 95% opacity.
- **Surface** (`surface`): white bands (audience strip, solutions), the icon tile on the mint card, and the backing behind the hero screenshot.
- **Mint** (`mint`): the one tinted card, "Something else?".
- **Ink scale:** `ink-strong` (hero h1), `ink` (default text and headings), `body` (lead paragraphs), `muted` (card copy), `subtle` (the "Trusted by" label).
- **Hairlines:** `line` (section and card borders, the nav's bottom border), `line-strong` (ghost-button border).
- **Selection:** `signal-ring` is the text-selection fill, with `ink-strong` text.

### Reserved tokens
`@theme` also defines `signal`, `line-soft`, `line-dashed`, and the status pairs `ok-ink`/`ok-bg` and `info`/`info-ink`/`info-bg`. Nothing on the page uses them right now. They are kept for light-ground status chips (green = ready, blue = built to order), a status dot, and the open-ended "And more" card. Use them only for those roles.

### Named Rules
**The Status Semantics Rule.** Chip and dot colours always mean something: green is live or ready, blue is custom or to order. Never use them as decoration, and never add a third status colour without a third status.

**The Neon Stays Dark Rule.** The `neon` family appears only on `forest` or `primary` grounds. On light grounds it fails contrast and reads as a gimmick.

## Typography

**Display Font:** Poppins 500 (falling back to Jost, Futura, system-ui), self-hosted via `@fontsource/poppins/500.css`, with only that weight loaded.
**Body Font:** Jost variable (falling back to Futura, Century Gothic, system-ui), self-hosted via `@fontsource-variable/jost`.

**Character:** Poppins is the wordmark's own face, geometric and slightly friendly, used only for headings. Jost is a quieter geometric sans for reading. Together they feel engineered without feeling cold.

Heading roles are `@utility` classes in `style.css` (`type-display`, `type-heading`, `type-card-title`, `type-title`). They own face, size, weight, tracking and (for display and heading) balanced wrapping. Components add only colour.

### Hierarchy
- **Display** (`type-display`): the hero h1 only. Its last line is the province slot, in `primary`.
- **Headline** (`type-heading`): every section h2, including the contact panel's.
- **Card title** (`type-card-title`): solution card h3s.
- **Title** (`type-title`): service card and approach step h3s.
- **Eyebrow** (`eyebrow` utility, uppercase): the short label above every section heading. It is `primary` on light grounds, `neon-soft` on forest and `neon-pale` on primary.
- **Lead** (18px, line-height 1.55–1.65, `body` or `muted` colour; the hero's goes up to 20px from tablet): the paragraph beside or under a heading. Capped at 600–720px wide.
- **Body** (16px, 1.6, `muted` colour or `forest-muted`): card and step copy.
- **Contact email** (Jost 500, fluid 24–36px, 2px underline at an 8px offset): the panel's call to action. It is allowed to break anywhere on narrow screens.
- **UI** (Jost 500, 15px): the nav button. The hero's ghost button is Jost 600 at 16px.
- **Label** (`text-label`, 13px, 600): status chips. Step ordinals ("Step 1"…) are Jost 600 at 15px with 0.02em tracking, in `neon-soft`.

### Named Rules
**The Wordmark Voice Rule.** Poppins 500 is for headings and nothing else. Buttons, labels, ordinals and the contact email are Jost.

**The Dark-Ground Weight Rule.** Paragraphs and list items on `forest` or `primary` grounds are set at Jost 450, to offset light-on-dark thinning. The rule is applied globally in `style.css` with `:where()`, so any weight utility overrides it.

## Layout

- **Container:** 1200px max width, centred, with 24px side padding on mobile and 32px from tablet up. The nav, hero, every section and the footer all share it.
- **Vertical rhythm:** sections are 80px top and bottom on mobile and 112px from tablet up. The hero is tighter (64/80px, 96/88px from tablet). The audience strip is a slim 32px band.
- **Hero grid:** a single column on mobile. From tablet up it becomes a 7:5 split, with copy on the left and the screenshot on the right.
- **Two-column intro:** "What we do" pairs a heading column (min 380px) with a lead-copy column (min 480px) in a wrapping flex row. They stack on their own with no breakpoints. The solutions header does the same with a right-aligned 400px lead.
- **Card grids:** wrapping flex with 20px gaps.
  - Service cards (min 240px) sit four across on desktop and two by two on tablet.
  - Solution cards (min 340px) sit three across, then two, then one.
  - Approach steps (min 240px, 32px gap) sit three across.
- **Band sequence:** paper (hero), then surface with hairlines (audience), paper (services), surface with hairlines (solutions, forest cards), forest (approach), paper holding the primary contact panel, and the forest footer. Change the ground rather than stacking borders.
- **Nav:** sticky, `paper` at 95% with a small backdrop blur and a bottom hairline. It holds the logo and a single CTA only, with no section links and no mobile menu.

## Elevation & Depth

The system is flat. Depth comes from changes of ground (paper, surface, forest, primary) and 1px hairlines, not from shadow.

### Shadow Vocabulary
- **Card shadow** (`shadow-card`: `0 12px 32px rgba(15, 40, 32, 0.06)`): the hero screenshot only. A barely-there, green-tinted lift.

The hero screenshot is the one place with spatial depth. From tablet up it is tilted like a monitor seen from the left (`rotateY(-18deg) rotateX(4deg)`, 1400px perspective, hinged on its left edge). It fades into the page through a left-to-right mask. That mask is the only gradient in the system.

### Named Rules
**The One Shadow Rule.** Only the hero screenshot gets a shadow. Everything else is flat, separated by `line` borders or a change of background.

## Shapes

Gently rounded rectangles, with the radius growing with the size of the container:
- **8px** (`sm`): the nav button.
- **10px** (`md`): the hero ghost button and the service icon tiles.
- **14px** (`lg`): service cards.
- **16px** (`xl`): solution cards and the hero screenshot.
- **20px** (`2xl`): the contact panel.
- **Pill** (`full`): status chips and their dots.

Borders are 1px hairlines in `line`, or `line-strong` on the ghost button. The one heavier stroke is the 2px `neon` rule that tops each approach step. Status dots are 8px circles.

## Components

### Buttons
Restrained and confident: solid green or an outlined green, never both loud.
- **Shape:** slightly rounded (8px for the nav, 10px for the hero).
- **Primary** ("Email us" in the nav): solid `primary`, white Jost 500 at 15px, 12px × 20px padding, at least 44px tall. Hover darkens to `primary-hover`. It jumps to `#contact`.
- **Ghost** ("See ready-made solutions" in the hero): transparent with a `line-strong` border, `primary` Jost 600 text, 16px × 24px padding, at least 52px tall. Hover fills with `primary-tint`. It jumps to `#solutions`.
- **Focus:** a 2px `primary` outline at a 3px offset with a 2px radius, switching to `neon-pale` on forest and primary grounds. Colour transitions use Tailwind's default duration.

### Chips
- **"Available now":** a pill in `forest-raised` with `neon-pale` 13px/600 text and an 8px `neon` dot. It appears on solution cards only.
- **Reserved light-ground pairs:** `ok-bg`/`ok-ink` with a `signal` dot for ready, and `info-bg`/`info-ink` with an `info` dot for built to order (The Status Semantics Rule).

### Cards / Containers
- **Service card:** transparent on paper, 1px `line` border, 14px radius, 28px padding. It stacks a 44px icon tile, a `type-title` heading and `muted` body.
  - **Icon tile:** a 44px square at 10px radius in `primary-tint`, holding a 24px Lucide stroke icon in `primary` at 1.75 stroke, inlined as SVG paths.
- **"Something else?" card:** the same shape on `mint` with no border. Its icon tile flips to `surface`, and its copy is `body`.
- **Solution card:** `forest`, 16px radius, 36px padding. It stacks an "Available now" chip, a `type-card-title`, `forest-muted` body, and a `neon-soft` 14px/600 proof line pinned to the bottom ("Implemented at …").
- **Contact panel:** a `primary` block at 20px radius. Padding is 56px × 28px on mobile and 72px × 56px from tablet up. It holds a `neon-pale` eyebrow, a white `type-heading`, an `on-primary-muted` lead, and the email address as a large underlined link. There is no form.

### Navigation
- **Logo:** `sg-logo.svg` (dark), 52px tall (64px from tablet), linking to `#top`.
- **CTA:** a single primary "Email us" button. There are no section links, active states or mobile menu.
- **Surface:** sticky, `paper` at 95% with a backdrop blur and a `line` bottom border.

### Hero (signature)
- **Headline:** an eyebrow-free display h1, "Your EMR was built for the U.S. We make it work for", over a one-line slot strip in `primary`.
- **Slot motion:**
  - The strip runs bottom-up through province names, including "P.E.I.", and lands on "Canada."
  - It makes three slow ticks 2.2s apart (0.6s, slight overshoot easing `cubic-bezier(0.34, 1.45, 0.64, 1)`), then a 2.2s spin to the last row (`cubic-bezier(0.12, 0.7, 0.18, 1.04)`).
  - It replays every 2 minutes while the tab is visible.
  - Under `prefers-reduced-motion` it shows "Canada." at once.
  - Screen readers always get a static "Canada."; the strip is `aria-hidden`.
- **Lead and action:** a `body` lead capped at 600px, then the ghost button.
- **Screenshot:** a real Advanced Coder View capture (`acv-diagnostics.webp`), cropped to 5:4 from the top-left, at 16px radius with a `line` border and `shadow-card`. It is tilted and masked as described in Elevation & Depth, and carries descriptive alt text.

### Audience strip
A white band framed top and bottom by hairlines. A "Trusted by" label (14px/600, `subtle`) leads a wrapping row of client logos with 48px horizontal gaps. Each logo is set to its own height (40–64px) so they balance optically, is lazy-loaded, and uses the organisation's name as alt text. Show only clients confirmed in `PRODUCT.md`.

### Approach steps
An ordered list on forest, three across. Each step is topped by a 2px `neon` rule, then a "Step N" ordinal, a white `type-title` and `forest-muted` body.

### Footer
A `forest` band with a `forest-raised` top border.
- **Left:** the light logo (`sg-logo-gray.svg`, 48px tall, 56px from tablet), a dot separator and "Ontario, Canada".
- **Right:** the copyright line with an auto-updating year, and the AI-assistance note in 12px, stacked and right-aligned from tablet up.
- **Text:** 14px `forest-muted`.

## Do's and Don'ts

### Do:
- **Do** use theme tokens for every colour, radius and font. Add a token to `@theme` before using a new value.
- **Do** keep status colours semantic (The Status Semantics Rule), and use the reserved `ok`/`info` pairs if light-ground status chips return.
- **Do** keep email as the only contact path. "No forms" is part of the voice.
- **Do** use real product screenshots and real client logos as the imagery, never stock or illustration.
- **Do** write claims only from `PRODUCT.md`'s "Evidence on Hand", and use placeholders instead of invented stats.
- **Do** keep every button at least 44px tall, and keep reduced-motion and screen-reader fallbacks on any animated text.

### Don't:
- **Don't** use `neon` colours on light grounds, or add shadows beyond the hero screenshot.
- **Don't** add gradients beyond the hero screenshot's edge mask, or illustrations, emoji or decorative colour. The audience is hospital IT and administration leadership.
- **Don't** put two full-width forest bands next to each other. Forest is for the solution cards, the approach band and the footer.
- **Don't** set buttons, labels or body text in Poppins (The Wordmark Voice Rule).
- **Don't** bring back the old system (warm paper `#faf8f4`, Plus Jakarta Sans, IBM Plex Mono, the bright-green `#6ae861` highlight band), or the Inter and Space Grotesk pairing that followed it, or the brief Bodoni Moda headings. All have been replaced.
