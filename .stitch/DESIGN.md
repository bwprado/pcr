---
name: Technical Refinement
colors:
  surface: '#faf9fc'
  surface-dim: '#dbd9dd'
  surface-bright: '#faf9fc'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f6'
  surface-container: '#efedf1'
  surface-container-high: '#e9e7eb'
  surface-container-highest: '#e3e2e5'
  on-surface: '#1b1b1e'
  on-surface-variant: '#44474e'
  inverse-surface: '#303033'
  inverse-on-surface: '#f2f0f3'
  outline: '#74777f'
  outline-variant: '#c4c6cf'
  surface-tint: '#495f84'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#001b3d'
  on-primary-container: '#6f84ac'
  inverse-primary: '#b1c7f2'
  secondary: '#004ae7'
  on-secondary: '#ffffff'
  secondary-container: '#3666ff'
  on-secondary-container: '#fffbff'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#351001'
  on-tertiary-container: '#b2755b'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#b1c7f2'
  on-primary-fixed: '#001b3d'
  on-primary-fixed-variant: '#31476b'
  secondary-fixed: '#dce1ff'
  secondary-fixed-dim: '#b7c4ff'
  on-secondary-fixed: '#001552'
  on-secondary-fixed-variant: '#0038b6'
  tertiary-fixed: '#ffdbcd'
  tertiary-fixed-dim: '#fdb698'
  on-tertiary-fixed: '#351001'
  on-tertiary-fixed-variant: '#6b3a24'
  background: '#faf9fc'
  on-background: '#1b1b1e'
  surface-variant: '#e3e2e5'
  frame-border: '#E5E7EB'
  surface-muted: '#F9F9F8'
  text-body: '#4B5563'
typography:
  headline-lg:
    fontFamily: Source Serif 4
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Source Serif 4
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Source Serif 4
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.3'
  headline-sm:
    fontFamily: Source Serif 4
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.05em
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.5'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  page-max-width: 1200px
  gutter: 24px
  margin-mobile: 16px
  frame-gap: 48px
---

## Brand & Style

The design system is defined by a "Technical Refinement" aestheticâ€”a sophisticated blend of traditional authority and modern developer-centric utility. It targets professionals who value precision, compliance, and clarity. 

The visual narrative is anchored by a structured, "framed" layout that uses technical motifs like dashed borders to evoke the feeling of a blueprint or a certified document. It avoids the heaviness of traditional corporate design by utilizing ample white space and sharp, minimalist UI elements. The emotional response should be one of "reliable innovation"â€”where the legacy of a serif-led brand meets the efficiency of a modern SaaS tool.

## Colors

The palette is rooted in a high-contrast foundation of deep navy and crisp white. 

- **Primary (Deep Navy):** Reserved for headers, prominent navigation backgrounds, and primary serif headings. This provides the authoritative weight of the brand.
- **Secondary (Technical Blue):** Used for interactive elements, primary buttons, and focus states. It acts as the modern "utility" color.
- **Neutral (Grays):** A scale of warm grays provides subtle background shifts.
- **Surface Strategy:** Backgrounds are kept predominantly white to maintain the clean, "document" feel, with light gray used only for subtle section differentiation or container fills.

## Typography

This design system uses a dual-type approach to balance tradition and modernity.

- **Headlines:** **Source Serif 4** provides an elegant, academic, and literary tone. It should be used for all major page headings and section titles.
- **UI & Body:** **Hanken Grotesk** is chosen for its extreme legibility and sharp, contemporary geometric forms. It handles all functional data, navigation, and long-form reading.
- **Technical Elements:** For small metadata or code-like snippets (e.g., certification numbers), a monospaced font can be used sparingly to reinforce the technical theme.

## Layout & Spacing

The layout utilizes a fixed-width central column (max 1200px) that is framed by vertical dashed borders.

- **The Frame:** Vertical dashed lines (1px width, `frame-border` color) sit exactly at the page width limit. These lines should extend the full height of the viewport, creating a "blueprint" effect.
- **Grid:** A 12-column grid is used within the frame. Gutters are fixed at 24px to maintain a spacious, professional feel.
- **Vertical Rhythm:** Sections are separated by large, consistent gaps (`frame-gap`) to prevent information density from feeling overwhelming.
- **Responsive:** On mobile, the vertical dashed lines move to the screen edges (16px margin) and the 12-column grid collapses to a single-column stack.

## Elevation & Depth

Hierarchy is achieved primarily through structural lines and tonal shifts rather than heavy shadows.

- **Structural Outlines:** 1px dashed or solid lines are the primary method of separating content modules, inspired by technical drawings.
- **Subtle Depth:** A single, very soft ambient shadow is used only for "active" floating elements like open menus or primary cards (Blur: 20px, Opacity: 4%, Color: Primary).
- **Tonal Layering:** The primary navigation uses the deep navy background to sit "above" the white canvas, creating a clear anchor for the user.

## Shapes

The shape language is "Soft-Technical." Most UI elements utilize a minimal 4px radius (`roundedness: 1`). This is enough to feel modern and accessible without losing the professional, "square" rigor required by a compliance-heavy brand.

Buttons and input fields follow this 4px rule, while larger card containers may occasionally use 8px (`rounded-lg`) to differentiate them from smaller UI components.

## Components

- **Buttons:** Primary buttons use the `secondary_color_hex` (Technical Blue) with white text. They should have a subtle 1px border that is 10% darker than the fill. Secondary buttons are outlined in Deep Navy with no fill.
- **Dashed Containers:** Distinct sections or "featured" content blocks should be wrapped in a 1px dashed border (`frame-border`) to match the global layout frame.
- **Input Fields:** Use a 1px solid border in a light neutral gray. On focus, the border shifts to Technical Blue. Labels should always be in `label-md` (Hanken Grotesk, Semi-bold).
- **Cards:** Cards should have no shadow by default; instead, use a 1px solid border or a very light gray fill to define their area.
- **Tables/Lists:** Use horizontal dividers only (1px solid). Headers should be Deep Navy with white text (`label-md` style) to provide strong grouping.
- **Chips/Badges:** Use small, pill-shaped backgrounds with `body-sm` typography for status indicators (e.g., "Active", "Expired").