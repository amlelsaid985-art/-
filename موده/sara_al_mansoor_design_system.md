---
name: "Dusty Rose & Ivory Portfolio"
description: "An Arabic RTL personal portfolio design system pairing warm ivory cream (#fdfaf8) and soft beige (#f7efe9) surfaces with dusty rose (#c78b88 / #a96d6a) accents, pill buttons, 24px/16px rounded cards, and Tajawal + Cormorant Garamond typography."
---

## Overview

This design system powers an Arabic-first (`dir="rtl"`) personal portfolio for **سارة المنصور (Sara Al-Mansoor)**. It embodies a soft, warm editorial aesthetic—combining ivory cream and soft beige surfaces, dusty rose accents, generous `16px`–`24px` rounded corners, pill-shaped buttons and badges, and diffused warm shadows.

## Colors

The palette uses the exact warm ivory (`#fdfaf8`), soft beige (`#f7efe9`), and dusty rose (`#c78b88`, `#a96d6a`, `#dfb6b2`) tones with warm brownish-gray ink (`#3d3230` and `#786966`).

```yaml
colors:
  accent-pink: "#dfb6b2"
  accent-rose: "#c78b88"
  accent-rose-dark: "#a96d6a"
  light:
    primary: "#8f5451"
    on-primary: "#FFFFFF"
    primary-container: "#c78b88"
    on-primary-container: "#3B302F"
    secondary: "#a96d6a"
    on-secondary: "#121212"
    secondary-container: "#f3e4e1"
    on-secondary-container: "#3d3230"
    tertiary: "#4f8f69"
    on-tertiary: "#1A1A1A"
    tertiary-container: "#67b086"
    on-tertiary-container: "#383838"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#fdfaf8"
    on-background: "#3d3230"
    surface: "#fdfaf8"
    surface-dim: "#eadcd5"
    surface-bright: "#fdfaf8"
    surface-container-lowest: "#ffffff"
    surface-container-low: "#f7efe9"
    surface-container: "#f3e4e1"
    surface-container-high: "#efe3da"
    surface-container-highest: "#eadcd5"
    on-surface: "#3d3230"
    surface-variant: "#f6ebe9"
    on-surface-variant: "#665855"
    outline: "#786966"
    outline-variant: "#eadcd5"
    inverse-surface: "#3d3230"
    inverse-on-surface: "#fdfaf8"
    inverse-primary: "#dfb6b2"
  dark:
    primary: "#dfb6b2"
    on-primary: "#3d3230"
    primary-container: "#a96d6a"
    on-primary-container: "#131212"
    secondary: "#c78b88"
    on-secondary: "#3B302F"
    secondary-container: "#544240"
    on-secondary-container: "#f7efe9"
    tertiary: "#8BD896"
    on-tertiary: "#003915"
    tertiary-container: "#25713A"
    on-tertiary-container: "#A4F2AE"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1c1716"
    on-background: "#f7efe9"
    surface: "#1c1716"
    surface-dim: "#1c1716"
    surface-bright: "#3d3230"
    surface-container-lowest: "#14100f"
    surface-container-low: "#241d1c"
    surface-container: "#2b2322"
    surface-container-high: "#352b29"
    surface-container-highest: "#3d3230"
    on-surface: "#f7efe9"
    surface-variant: "#544240"
    on-surface-variant: "#eadcd5"
    outline: "#a99995"
    outline-variant: "#544240"
    inverse-surface: "#f7efe9"
    inverse-on-surface: "#3d3230"
    inverse-primary: "#a96d6a"
```

## Typography

**Tajawal** handles all Arabic headlines, body copy, and UI controls with clean geometric legibility in RTL. **Cormorant Garamond** serves English editorial labels, job titles, section tags, and metric numerals (`.en-font`).

Icons: Font Awesome

```yaml
typography:
  display-lg:
    fontFamily: "Tajawal"
    fontSize: 48px
    fontWeight: 800
    lineHeight: 58px
    letterSpacing: 0px
  display-lg-mobile:
    fontFamily: "Tajawal"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 40px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Tajawal"
    fontSize: 34px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: 0px
  headline-lg-mobile:
    fontFamily: "Tajawal"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Tajawal"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: 0px
  editorial-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: 0.2px
  editorial-sm:
    fontFamily: "Cormorant Garamond"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0.6px
  title-md:
    fontFamily: "Tajawal"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Tajawal"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Tajawal"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Tajawal"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Tajawal"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The layout uses a `dir="rtl"` fixed-max-width container (`max-w-[1200px]`) on desktop (`1280px`) collapsing cleanly to single-column stacks on mobile (`390px`). An 8px base spacing rhythm separates sections (`64px`–`80px`) and card grids (`24px`–`32px`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 72px
  page-margin: 24px
```

## Elevation & Depth

Surfaces alternate between warm ivory (`surface`) and soft beige (`surface-container-low`), with elevated white cards (`surface-container-lowest`) framed by soft `1px` borders (`outline-variant`) and diffused warm ambient shadows (`0 14px 40px rgba(95, 65, 60, 0.06)`).

## Shapes

The system pairs soft **Editorial Rounded** cards (`16px` medium, `24px` large) and `12px` form inputs with **pill-shaped (`9999px`)** buttons, filter chips, skill tags, and timeline dates, plus an arched portrait frame (`220px 220px 28px 28px`).

```yaml
rounded:
  sm: 12px
  DEFAULT: 16px
  md: 16px
  lg: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transitions are crisp and restrained (`150ms`–`220ms`), animating only `transform`, `opacity`, `border-color`, and `background-color` while respecting `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

Copy is written in warm, professional Arabic (`dir="rtl"`) with a feminine creative voice matching the portfolio owner. English labels (`.en-font`) are used for section tags, job titles, and metric figures. Actions use clear Arabic verbs (`تصفح الأعمال`, `تحميل CV`, `إرسال الرسالة`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
