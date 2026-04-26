---
name: SOLID Architectural Framework
colors:
  surface: '#f8f9ff'
  surface-dim: '#d8dae1'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f3fa'
  surface-container: '#eceef5'
  surface-container-high: '#e6e8ef'
  surface-container-highest: '#e0e2e9'
  on-surface: '#181c21'
  on-surface-variant: '#404751'
  inverse-surface: '#2d3136'
  inverse-on-surface: '#eef1f7'
  outline: '#717882'
  outline-variant: '#c0c7d3'
  surface-tint: '#0061a3'
  primary: '#005996'
  on-primary: '#ffffff'
  primary-container: '#0072be'
  on-primary-container: '#edf3ff'
  inverse-primary: '#9ecaff'
  secondary: '#835500'
  on-secondary: '#ffffff'
  secondary-container: '#feae2f'
  on-secondary-container: '#6c4500'
  tertiary: '#85348d'
  on-tertiary: '#ffffff'
  tertiary-container: '#a14ea8'
  on-tertiary-container: '#ffeffa'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d1e4ff'
  primary-fixed-dim: '#9ecaff'
  on-primary-fixed: '#001d36'
  on-primary-fixed-variant: '#00497d'
  secondary-fixed: '#ffddb4'
  secondary-fixed-dim: '#ffb955'
  on-secondary-fixed: '#291800'
  on-secondary-fixed-variant: '#633f00'
  tertiary-fixed: '#ffd6fc'
  tertiary-fixed-dim: '#fdaaff'
  on-tertiary-fixed: '#36003d'
  on-tertiary-fixed-variant: '#73227c'
  background: '#f8f9ff'
  on-background: '#181c21'
  surface-variant: '#e0e2e9'
typography:
  display-xl:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-bold:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1440px
  gutter: 24px
  margin-edge: 40px
  stack-sm: 12px
  stack-md: 24px
  stack-lg: 48px
---

## Brand & Style

The design system is engineered to project an aura of **Corporate Premium**—a balance of institutional authority and modern educational agility. The aesthetic is rooted in **Minimalism** with **Modern Corporate** influences, prioritizing clarity of information and the high-fidelity presentation of video content (thinkpills).

The UI evokes a sense of structured growth. It avoids trendy clutter in favor of generous whitespace, precise alignment, and a sophisticated "gallery" feel. Every element is designed to fade into the background, allowing the educational content to remain the focal point while maintaining a high-end, bespoke software experience.

## Colors

The palette leverages a pristine white base to ensure a "breathable" high-end environment. 

- **Primary Blue (#0072BE):** Used for primary actions, navigation states, and progress indicators. It represents the "Solid" foundation.
- **Accent Orange (#F3A525):** Reserved for highlights, notifications, or specific "call-to-learning" moments to draw the eye without overwhelming.
- **Accent Purple (#8A3992):** Used for specialized content categorization, premium features, or expert-led tracks.
- **Neutral Greys:** A tiered system of light greys (#F8F9FA to #E9ECEF) is used to define modular sections and backgrounds for video thumbnails, ensuring the UI feels layered rather than flat.

## Typography

This design system utilizes **Manrope** for headings to capture a refined, geometric, and modern corporate essence similar to Avenir Next. **Inter** is utilized for body and UI elements due to its exceptional legibility at small sizes and its neutral, systematic feel.

Typography is treated with a strict hierarchy. Headlines should always be high-contrast (Dark Grey on White). Body text uses a slightly softened grey to reduce eye strain during long-form reading or video description scanning. Labels and metadata (e.g., video duration, "thinkpill" categories) use slightly increased letter spacing and semi-bold weights for immediate recognition.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy within a max-width container to maintain a premium "magazine" feel on larger monitors. 

- **Grid:** A 12-column system with 24px gutters.
- **Rhythm:** An 8px linear scale governs all padding and margins. 
- **Modules:** Content is grouped into distinct "learning modules" or blocks. Each block is separated by `stack-lg` spacing to signify clear transitions between different topics or video series. 
- **Video Focus:** The "thinkpill" video containers should respect a 16:9 or 4:3 aspect ratio, anchored to the grid, with specific attention to safe areas for overlaying play buttons and progress bars.

## Elevation & Depth

Visual hierarchy is established through **Tonal Layers** and **Low-Contrast Outlines** rather than heavy shadows.

- **Planes:** The main background is white. Secondary content modules sit on #F8F9FA surfaces. 
- **Borders:** Instead of shadows, use 1px solid borders in #E9ECEF to define cards and input fields.
- **Interaction Depth:** A subtle, extremely diffused ambient shadow (6% opacity, 12px blur) may be applied only when a card or video "thinkpill" is hovered, creating a tactile "lift" effect that signifies interactivity without breaking the clean corporate aesthetic.

## Shapes

The design system employs a **Soft** shape language. This conveys professionalism and precision while remaining approachable.

- **Standard Elements:** Buttons, input fields, and small cards use a 0.25rem (4px) radius.
- **Video Containers:** To emphasize the "thinkpill" as a flagship content piece, video thumbnails may use a slightly more pronounced 0.5rem (8px) radius to distinguish them from functional UI components.
- **Icons:** Use linear, 2px stroke icons with slightly rounded caps to match the typography's weight and the corner radii of the components.

## Components

- **Buttons:** Primary buttons are solid Blue (#0072BE) with white text. Secondary buttons use a Blue outline with a transparent background. Tertiary buttons are text-only with a heavy weight label.
- **Thinkpills (Video Cards):** The core component. A 16:9 thumbnail with a bottom-aligned progress bar (Orange #F3A525). Titles sit directly below the card in `headline-md`. Category chips (Purple #8A3992) sit in the top-left corner of the thumbnail.
- **Chips/Tags:** Small, low-saturation backgrounds using the primary or tertiary colors at 10% opacity, with full-saturation text for high legibility.
- **Input Fields:** Minimalist design with a 1px #E9ECEF border. On focus, the border transitions to Blue (#0072BE). Labels sit strictly above the input.
- **Lists:** Used for course curricula. High-density rows with subtle dividers. Use a "Play" icon in the leading position for video items and a "Document" icon for resources.
- **Progress Bars:** Thin, 4px height bars. Background is a light grey; the active state uses the corporate Blue or Orange to denote completion status.