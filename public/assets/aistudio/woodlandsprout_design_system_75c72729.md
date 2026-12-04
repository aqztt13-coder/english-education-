---
name: "WoodlandSprout"
description: "A warm, soft-pastel educational design system for children aged 4–8 learning English and Pre-Math, paired with a clear parent progress view."
---

## Overview

WoodlandSprout blends a cozy 2D storybook aesthetic with tactile, playful UI crafted for young learners aged 4–8 and their parents. Creamy off-white paper surfaces, soft pastel category tiles, friendly rounded typography, and gentle forest animal companions create a calm, encouraging environment free of visual clutter. Interactive elements feel chunky and responsive, while parent-facing analytics stay crisp, scannable, and reassuring.

## Colors

The palette pairs a creamy off-white `#FAF8F5` paper canvas with sage green as the primary action color, soft coral for playful highlights and quizzes, sky blue for math and audio cues, and warm yellow for stars, streaks, and celebrations.

- **Primary (Sage Green):** Grounded, encouraging action color for primary buttons, progress rings, and positive feedback.
- **Secondary (Soft Coral):** Warm, friendly accent for quiz callouts, stories, and interactive highlights.
- **Tertiary (Sky Blue):** Calm, clear accent for numbers, tracing guides, and audio prompts.
- **Warm Yellow & Pastels:** Golden star counters, streak badges, and soft pastel category card backgrounds.

```yaml
colors:
  warm-yellow: "#F7C948"
  on-warm-yellow: "#4A3500"
  warm-yellow-soft: "#FFF4CC"
  sage-soft: "#E1F2E7"
  coral-soft: "#FFE8E1"
  sky-soft: "#E2F2FD"
  lavender-soft: "#F0EBFA"
  success: "#286743"
  on-success: "#FFFFFF"
  light:
    primary: "#286743"
    on-primary: "#FFFFFF"
    primary-container: "#42815A"
    on-primary-container: "#F6FFF5"
    secondary: "#994530"
    on-secondary: "#FFFFFF"
    secondary-container: "#FE947A"
    on-secondary-container: "#5D1807"
    tertiary: "#00628D"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#68B3E5"
    on-tertiary-container: "#001E2F"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF8F5"
    on-background: "#1B1C1A"
    surface: "#FAF8F5"
    surface-dim: "#EAE8E5"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F3F0"
    surface-container: "#EFEEEB"
    surface-container-high: "#EAE8E5"
    surface-container-highest: "#E4E2DF"
    on-surface: "#1B1C1A"
    surface-variant: "#DCE5DB"
    on-surface-variant: "#404942"
    outline: "#707971"
    outline-variant: "#C0C9BF"
```

## Typography

**Boogaloo** brings friendly storybook warmth to display headings and greetings, while **Capriola** provides a soft, rounded sans-serif with open counters for effortless legibility across buttons, quiz prompts, and parent metrics. **Space Mono** is reserved for tabular counters, tracing numbers, and metric readouts.

```yaml
typography:
  display-lg:
    fontFamily: "Boogaloo"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 46px
    letterSpacing: 0px
  display-lg-mobile:
    fontFamily: "Boogaloo"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Boogaloo"
    fontSize: 34px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: 0px
  headline-lg-mobile:
    fontFamily: "Boogaloo"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Boogaloo"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Capriola"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Capriola"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Capriola"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-md:
    fontFamily: "Capriola"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Capriola"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Capriola"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Space Mono"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile-first single-column fluid layout (`390px` viewport) with generous `16px` horizontal page margins and a `4px` / `8px` spacing rhythm. Touch targets are at least `48px` tall so young fingers can tap confidently without accidental hits.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 24px
  page-margin: 16px
```

## Elevation & Depth

Cards sit on `#FFFFFF` or soft pastel fills over the `#FAF8F5` paper background, separated by soft, low-opacity warm shadows (`0 4px 16px rgba(27, 28, 26, 0.06)`) and subtle `1px` `outline-variant` borders where tactile definition helps, such as matching tiles and answer buttons.

## Shapes

Generous, friendly rounded corners define every surface. Category tiles and hero cards use `xl` (`24px`), standard cards and quiz tiles use `lg` (`16px`), and buttons, pills, and avatars use `full` (`9999px`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is gentle, bouncy, and reassuring. Button taps settle in `120ms`, while celebratory feedback banners ease in smoothly over `240ms`. Animations use `transform` and `opacity` only and respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Warm, encouraging, and playful for kids ("Well Done! You got it right!", "Ready to learn something fun?"), and clear, supportive, and concise for parents ("Emma is doing a wonderful job!"). Use sentence case for greetings and insights, title case for category tiles and screen headers, and `tabular-nums` for all star counts, streaks, and KPI metrics.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
