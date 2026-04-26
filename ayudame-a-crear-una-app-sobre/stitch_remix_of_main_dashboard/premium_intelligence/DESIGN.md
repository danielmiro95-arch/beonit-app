---
name: Premium Intelligence
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f3'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1b1b1b'
  on-surface-variant: '#404751'
  inverse-surface: '#303030'
  inverse-on-surface: '#f1f1f1'
  outline: '#717882'
  outline-variant: '#c0c7d3'
  surface-tint: '#0061a3'
  primary: '#005996'
  on-primary: '#ffffff'
  primary-container: '#0072be'
  on-primary-container: '#edf3ff'
  inverse-primary: '#9ecaff'
  secondary: '#8e3d96'
  on-secondary: '#ffffff'
  secondary-container: '#fa9dfe'
  on-secondary-container: '#7a2a83'
  tertiary: '#784d00'
  on-tertiary: '#ffffff'
  tertiary-container: '#986300'
  on-tertiary-container: '#fff0e2'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d1e4ff'
  primary-fixed-dim: '#9ecaff'
  on-primary-fixed: '#001d36'
  on-primary-fixed-variant: '#00497d'
  secondary-fixed: '#ffd6fc'
  secondary-fixed-dim: '#fdaaff'
  on-secondary-fixed: '#36003d'
  on-secondary-fixed-variant: '#73227c'
  tertiary-fixed: '#ffddb4'
  tertiary-fixed-dim: '#ffb955'
  on-tertiary-fixed: '#291800'
  on-tertiary-fixed-variant: '#633f00'
  background: '#f9f9f9'
  on-background: '#1b1b1b'
  surface-variant: '#e2e2e2'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-md:
    fontFamily: Manrope
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Manrope
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-bold:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-md:
    fontFamily: Manrope
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
  caption:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  mobile-margin: 16px
  desktop-gutter: 24px
---

## Brand & Style
The design system establishes a high-fidelity environment where the cinematic immersion of streaming platforms meets the surgical precision of elite productivity tools. It is engineered for high-level B2B decision-makers and learners who demand an interface that feels both powerful and effortless.

The visual style is **Minimalism** layered with **Glassmorphism**. It utilizes expansive white space and a rigorous typography-first approach to manage complex project data, while employing subtle translucent layers and background blurs to create a sense of depth and focus during immersive learning sessions. The result is a UI that feels "alive" and responsive, evoking an emotional response of clarity, professional authority, and quiet technological sophistication.

## Colors
This design system utilizes a "Color as Information" philosophy. The interface is predominantly achromatic, using **White** and **Light Gray** to maintain a clean, distraction-free dashboard. 

- **Primary Blue (#0072BE):** Reserved for primary actions, navigation states, and standard progress tracking.
- **Secondary Purple (#8A3992):** Dedicated exclusively to AI-assisted features, insights, and high-level project milestones to distinguish human input from machine assistance.
- **Tertiary Orange (#F3A525):** Used sparingly for alerts, attention-required states, and "Beta" features.
- **Neutrals:** Black is used for primary text to ensure maximum readability, while a range of cool grays defines borders and secondary metadata.

## Typography
**Manrope** is selected for its geometric purity and modern, premium feel that echoes Avenir Next. The typography system prioritizes a steep visual hierarchy:

- **Display levels** are used for immersive "Netflix-style" learning headers, using tight letter spacing and heavy weights.
- **Body levels** focus on legibility for long-form project documentation, utilizing generous line heights.
- **Label levels** borrow from the "Stripe/Linear" aesthetic—small, often uppercase, and strictly structured for dashboard efficiency.
- **Hierarchy:** Always lead with a strong Display or Headline weight to anchor the page, followed by high-contrast Label text for metadata.

## Layout & Spacing
The design system follows a **mobile-first, fluid grid** philosophy. 

- **Mobile:** A 4-column system with 16px side margins. Elements are primarily stacked to ensure ease of thumb interaction.
- **Desktop:** Scales to a 12-column grid.
- **Rhythm:** An 8px base unit governs all dimensions. Use `md (24px)` for standard component spacing and `xl (64px)` for section breaks to maintain the premium, "breathable" feel of the platform. 
- **Efficiency:** In dashboard views, horizontal density is increased by using `sm (12px)` gutters to allow for more data visualization without clutter.

## Elevation & Depth
Depth is used to signify the "layer of focus" within the platform. 

1.  **Base Layer:** Solid White (#FFFFFF).
2.  **Surface Layer:** Very Light Gray (#F8F9FA) with a 1px subtle border (#E9ECEF). Used for secondary containers.
3.  **Floating Layer (Cards):** Uses **Ambient Shadows**. These are extra-diffused (20px to 40px blur), low-opacity (5-8%) shadows with a slight blue tint (#0072BE at 5% opacity) to create a premium, "lifted" effect.
4.  **Immersive Overlays:** Use **Glassmorphism**. For modals or AI-recommendation drawers, use a backdrop filter (Blur: 12px) with a semi-transparent white fill (70% opacity). This maintains the "Netflix" sense of place even when navigating deep into menus.

## Shapes
The shape language is consistently **Rounded**, providing a soft, approachable aesthetic that balances the technical nature of AI.

- **Standard Components:** Buttons, inputs, and small cards use a **0.5rem (8px)** radius.
- **Containers:** Larger dashboard sections and premium cards use **1rem (16px)** to emphasize their "premium" status.
- **Interactive Elements:** Checkboxes and radio buttons maintain a slight roundness (4px) to feel modern but distinct from the pill-shaped status badges.

## Components
- **Buttons:** 
  - *Primary:* Solid Blue (#0072BE) with white text. Hover state: Lighten 10%. Active state: Scale down to 98%. 
  - *AI Action:* Solid Purple (#8A3992) with a subtle inner glow. 
  - *Disabled:* Light gray fill with dark gray text; cursor: not-allowed.
- **Premium Cards:** Feature a 1px border (#E9ECEF), 16px corner radius, and an ambient blue-tinted shadow. On hover, the shadow intensity increases and the card lifts 2px.
- **Input Fields:** Minimalist design with a 1px bottom border by default. On focus, the border transitions to a 2px Primary Blue highlight with a soft glow.
- **Status Badges:** Pill-shaped with low-opacity background fills (e.g., 10% Blue) and high-contrast text. 
- **Progress Bars:** Thin (4px) tracks. The "fill" should have a subtle gradient from the primary color to a slightly lighter tint, providing a sense of motion.
- **AI Insight Chips:** Small purple-bordered chips with a sparkling icon to denote machine-generated suggestions, differentiating them from user-created tags.