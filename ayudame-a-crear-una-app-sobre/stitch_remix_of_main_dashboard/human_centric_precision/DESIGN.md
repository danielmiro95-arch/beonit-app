---
name: Human-Centric Precision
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
  tertiary: '#894300'
  on-tertiary: '#ffffff'
  tertiary-container: '#ad5702'
  on-tertiary-container: '#fff0e8'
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
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#ffb785'
  on-tertiary-fixed: '#301400'
  on-tertiary-fixed-variant: '#713700'
  background: '#f8f9ff'
  on-background: '#181c21'
  surface-variant: '#e0e2e9'
typography:
  h1:
    fontFamily: Manrope
    fontSize: 40px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  h2:
    fontFamily: Manrope
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  h3:
    fontFamily: Manrope
    fontSize: 24px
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
    fontWeight: '600'
    lineHeight: '1.4'
  caption:
    fontFamily: Manrope
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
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
  lg: 48px
  xl: 80px
  container_max: 1280px
  gutter: 24px
---

## Brand & Style

The design system bridges the gap between high-performance corporate execution and human-centric learning. It is built on the philosophy of "Focus on People," ensuring that technology serves as an invisible enabler rather than a barrier.

The visual style is **Modern SaaS**, drawing inspiration from the clarity of Linear and the modularity of Notion. It employs a refined, professional aesthetic characterized by ample whitespace, soft structural elements, and a rhythmic layout. The emotional response is one of calm productivity—users should feel empowered, organized, and focused. By combining the reliability of deep blues with the energetic warmth of orange, the interface signals both corporate authority and the spark of individual growth.

## Colors

This design system utilizes a high-contrast primary palette to drive action and a diverse accent palette to categorize learning content (Thinkpills).

- **Primary Blue (#0072BE):** Represents the "SOLID" foundation—trust, execution, and the technological framework. Use for primary actions and brand presence.
- **Secondary Orange (#F3A525):** Represents the "Human" element—energy, curiosity, and learning. Use for secondary highlights and progress indicators.
- **Functional Accents:** The extended palette (Red, Purple, Green, Lime, Turquoise) is reserved for data visualization and content tagging, ensuring different training modules remain distinct.
- **Neutral Foundation:** Pure White is the primary canvas to maintain a clean SaaS look, while Black is used strictly for high-contrast typography.

## Typography

The typography system uses **Manrope** (as a high-quality alternative to Avenir Next) to maintain a modern, geometric, yet highly readable feel. 

- **Headlines:** Use Bold weights for H1 to establish clear hierarchy in dashboards. H2 transitions to Semibold to maintain a professional, less aggressive tone.
- **Body:** Standardized at 16px for optimal legibility in training modules. Line height is generous (1.6) to prevent cognitive fatigue during long reading sessions.
- **Labels:** Small caps or bold weights are used for metadata and chip labels to differentiate them from prose.

## Layout & Spacing

The design system employs a **Fixed Grid** philosophy for centralized content areas, ensuring the learning experience remains focused and doesn't stretch awkwardly on ultra-wide monitors.

- **The Grid:** A 12-column system with 24px gutters. Content should typically occupy a 1280px max-width container.
- **Modular Rhythm:** Spacing is strictly based on an 8px linear scale. Large 48px to 80px gaps are used to separate major sections, creating a "breathable" interface that mirrors the minimalist SaaS aesthetic.
- **Padding:** Internal card padding should be generous (24px to 32px) to ensure the UI feels premium and uncluttered.

## Elevation & Depth

To achieve the "Modern SaaS" look, this system avoids heavy gradients in favor of **Tonal Layers** and **Ambient Shadows**.

- **Surface Levels:** The background is slightly off-white (#F8FAFC) to allow pure white cards to "pop" visually.
- **Shadows:** Use extremely soft, multi-layered shadows. A primary "Soft Shadow" should have a large blur (20px-30px) and very low opacity (4-6%) with a slight blue tint (#0072BE) to tie into the brand.
- **Borders:** Subtle 1px borders in a light gray-blue are used to define boundaries where shadows are not appropriate, maintaining a crisp, architectural feel.

## Shapes

The shape language is **Rounded**, reflecting the "humanity" aspect of the brand. Sharp corners are avoided to ensure the platform feels approachable.

- **Standard Radius:** 0.5rem (8px) for buttons, input fields, and small components.
- **Large Radius:** 1rem (16px) for cards and containers, creating a soft, containerized look.
- **Pill Shapes:** Used exclusively for tags and status indicators to provide a visual contrast against the more structured rectangular cards.

## Components

### Buttons
- **Primary:** Solid #0072BE with white text. High emphasis, used for "Start Training" or "Submit."
- **Secondary:** Solid #F3A525 with white text. Used for secondary paths or "Next Steps."
- **Ghost:** Transparent background with Primary Blue text/border for less intrusive actions.

### Cards (The "Thinkpills")
- White background with 16px corner radius and a soft ambient shadow.
- Top section reserved for a color-coded "Accent" bar to categorize the training type.
- Content hierarchy: Label (Uppercase) -> Title (H3) -> Short Body Text -> Progress Bar.

### Form Inputs
- Soft borders (1px, #E2E8F0) with 8px radius. 
- On focus: Border changes to Primary Blue with a subtle outer glow.

### Additional Elements
- **Progress Bars:** Thin, using Secondary Orange to indicate completion.
- **Status Chips:** Pill-shaped with low-opacity background tints matching the accent colors and high-saturation text for readability.
- **Navigation:** Vertical sidebar with clean icons and plenty of "active state" breathing room.