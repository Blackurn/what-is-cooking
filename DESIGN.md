---
name: Garden Pot Aesthetic
colors:
  surface: '#f4fafd'
  surface-dim: '#d4dbdd'
  surface-bright: '#f4fafd'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eef5f7'
  surface-container: '#e8eff1'
  surface-container-high: '#e2e9ec'
  surface-container-highest: '#dde4e6'
  on-surface: '#161d1f'
  on-surface-variant: '#404a38'
  inverse-surface: '#2b3234'
  inverse-on-surface: '#ebf2f4'
  outline: '#707b66'
  outline-variant: '#bfcab2'
  surface-tint: '#2c6c00'
  primary: '#2c6c00'
  on-primary: '#ffffff'
  primary-container: '#53b610'
  on-primary-container: '#174000'
  inverse-primary: '#78de3e'
  secondary: '#904d00'
  on-secondary: '#ffffff'
  secondary-container: '#fd8b00'
  on-secondary-container: '#603100'
  tertiary: '#705d00'
  on-tertiary: '#ffffff'
  tertiary-container: '#bc9e00'
  on-tertiary-container: '#423600'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#93fc58'
  primary-fixed-dim: '#78de3e'
  on-primary-fixed: '#082100'
  on-primary-fixed-variant: '#205100'
  secondary-fixed: '#ffdcc3'
  secondary-fixed-dim: '#ffb77d'
  on-secondary-fixed: '#2f1500'
  on-secondary-fixed-variant: '#6e3900'
  tertiary-fixed: '#ffe16d'
  tertiary-fixed-dim: '#e9c400'
  on-tertiary-fixed: '#221b00'
  on-tertiary-fixed-variant: '#544600'
  background: '#f4fafd'
  on-background: '#161d1f'
  surface-variant: '#dde4e6'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.04em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  max-width: 1280px
---

## Brand & Style

The design system is built to evoke the warmth, joy, and freshness of a home-cooked meal. It targets home cooks who value accessibility and health without sacrificing the fun of culinary exploration. 

The visual style is **Modern-Organic**. It takes inspiration from the "pot" illustration by utilizing soft, exaggerated roundedness, high-saturation accents, and a clean, spacious layout. This approach balances professional reliability with a playful, welcoming personality. The UI should feel as approachable as a favorite kitchen tool—tactile, friendly, and vibrant.

## Colors

The palette is derived directly from fresh produce. 
- **Primary (Leafy Green):** Used for main actions, success states, and brand-heavy elements like the "pot" character.
- **Secondary (Carrot Orange):** Used for secondary CTAs, highlights, and energy.
- **Tertiary (Sunny Yellow):** Applied to badges, ratings, and accents to add warmth and light.
- **Quaternary (Tomato Red):** Reserved for highlights requiring urgency, such as "Favorited" icons, spicy intensity levels, or critical alerts.
- **Neutral:** A deep charcoal-grey rather than pure black is used for text to maintain a softer, more organic feel against the high-energy colors.

The background is a soft off-white to reduce eye strain and provide a clean canvas for the vibrant ingredient colors.

## Typography

The design system utilizes **Plus Jakarta Sans** across all levels. Its soft, modern curves and optimistic geometry mirror the rounded edges of the illustration. 

- **Headlines:** Set in bold weights with tight letter spacing for a punchy, editorial feel. 
- **Body:** Open counters and generous line heights ensure that long ingredient lists and cooking instructions remain highly legible.
- **Labels:** Used for tags (e.g., "Vegan", "15-min") in semi-bold weights for quick scannability.

## Layout & Spacing

The layout follows a **Fluid-to-Fixed** hybrid model. On desktop, content is contained within a 12-column grid with a maximum width of 1280px to prevent recipe lines from becoming too long to read. 

- **Vertical Rhythm:** Built on an 8px base unit. Generous white space between sections (64px+) allows the vibrant colors to breathe without overwhelming the user.
- **Breakpoints:**
  - **Mobile (<600px):** 4 columns, 20px margins. Lists stack vertically.
  - **Tablet (600px - 1024px):** 8 columns, 40px margins. Grid cards appear in 2-up layouts.
  - **Desktop (>1024px):** 12 columns, 64px margins. Features a sidebar for recipe metadata or filters.

## Elevation & Depth

Depth is achieved through **Tonal Layers** and **Soft Ambient Shadows** rather than harsh outlines.

- **Level 0 (Background):** A flat, soft off-white (#FAFAFA).
- **Level 1 (Cards):** Pure white surfaces with a very soft, diffused shadow (10% opacity) and a subtle 1px border in a pale grey-green.
- **Level 2 (Popovers/Modals):** Increased shadow spread and a slight backdrop blur to maintain focus on the active task (e.g., a timer or unit converter).
- **Interactive:** Buttons use a slight "press" effect (downward translation) to mimic the tactile feel of kitchen controls.

## Shapes

The shape language is the core of this design system's "friendly" character. 
- **Standard UI (Buttons, Inputs, Cards):** Use a 0.5rem (8px) radius.
- **Large Elements (Featured Recipe Hero, Large Modals):** Use a 1.5rem (24px) radius.
- **Chips/Badges:** Always use the "Pill" style (full rounding) to contrast against the more structured card shapes.
- **Iconography:** Icons should feature rounded caps and corners, avoiding any sharp 90-degree points.

## Components

- **Buttons:** Primary buttons are Leafy Green with white text, featuring a subtle gradient to add "plumpness." Secondary buttons use the Carrot Orange as an outline or light tint.
- **Recipe Cards:** Large image-first layout with the title in Headline-MD. Dietary tags (Gluten-Free, etc.) appear as pill-shaped chips in the top-right corner.
- **Ingredient Lists:** Interactive checkboxes with a Tomato Red checkmark when active. High contrast between the text and the background for visibility in a messy kitchen environment.
- **Input Fields:** Thick 2px borders that turn Leafy Green when focused. Placeholder text is soft and friendly.
- **Instruction Steps:** Large, Sunny Yellow circular numbers to guide the eye through the cooking process sequentially.
- **Nutritional Badges:** Circular or soft-square modules that highlight key data like "Calories" or "Protein" using the brand's secondary colors.