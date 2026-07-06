---
name: Clinical Precision
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#45464d'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#006591'
  on-secondary: '#ffffff'
  secondary-container: '#39b8fd'
  on-secondary-container: '#004666'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#00201c'
  on-tertiary-container: '#009485'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#c9e6ff'
  secondary-fixed-dim: '#89ceff'
  on-secondary-fixed: '#001e2f'
  on-secondary-fixed-variant: '#004c6e'
  tertiary-fixed: '#62fae3'
  tertiary-fixed-dim: '#3cddc7'
  on-tertiary-fixed: '#00201c'
  on-tertiary-fixed-variant: '#005047'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  section-padding-desktop: 80px
  section-padding-mobile: 48px
---

## Brand & Style
The design system is engineered to project clinical excellence, surgical precision, and a high degree of patient empathy. The target audience includes health-conscious families and professionals seeking a modern, technologically advanced dental experience.

The style is **Corporate / Modern** with a focus on high-clarity minimalism. It utilizes ample white space to evoke a sterile, clean environment while using soft-focus imagery and smooth transitions to maintain a welcoming atmosphere. The UI avoids unnecessary decorative elements, ensuring that information hierarchy is absolute and trust-inspiring.

## Colors
The palette is rooted in a professional **Navy (Primary)** to establish authority and trust. **Cerulean (Secondary)** is used for primary interactive elements and key brand accents, providing a modern medical feel. A **Soft Mint (Tertiary)** is reserved for success states, hygiene-related highlights, and secondary call-to-actions to keep the interface feeling fresh and approachable.

- **Surface Levels**: Use crisp white (#FFFFFF) for cards and modals, and the light neutral (#F8FAFC) for page backgrounds to reduce eye strain and define content boundaries.
- **Text**: Use Primary Navy for headings to maintain strong contrast and a deep charcoal (#334155) for body text to ensure maximum readability.

## Typography
The design system utilizes **Inter** exclusively to ensure a systematic, utilitarian aesthetic that remains highly legible across all digital touchpoints. 

- **Headlines**: Tight letter-spacing and bold weights for a confident, structured look.
- **Body**: Generous line heights to facilitate easy reading of medical information and service descriptions.
- **Labels**: Used for category tags (e.g., "General Dentistry") and form headers, often paired with slightly increased letter spacing for a refined, modern feel.

## Layout & Spacing
This design system employs a **12-column fluid grid** for desktop and a **4-column grid** for mobile. The rhythm is based on an 8px baseline to ensure consistent alignment.

- **Desktop**: Content is contained within a 1280px max-width container. Sections are separated by significant vertical padding (80px) to allow the design to "breathe" and maintain a clinical, uncluttered feel.
- **Mobile**: Margins are reduced to 16px. Content stacks vertically, with service cards and testimonial blocks transitioning into horizontally scrollable carousels where appropriate to save vertical space.

## Elevation & Depth
Depth is conveyed through **Tonal Layers** and **Ambient Shadows**. This approach maintains the "flat" professional look of a medical site while providing necessary affordances for interactivity.

- **Default Surface**: Flat white with a subtle 1px border (#E2E8F0).
- **Elevated Cards (Hover)**: Apply a soft, highly diffused shadow (0px 10px 25px rgba(15, 23, 42, 0.05)) to suggest "lift" without appearing heavy.
- **Modals/Booking Overlays**: Use a semi-transparent backdrop blur (12px) with a Primary Navy tint at 20% opacity to maintain focus on the booking task.

## Shapes
The shape language is **Soft**. This choice balances the precision of sharp corners with the friendliness of fully rounded elements. 

- **Buttons & Inputs**: Use 0.25rem (4px) corner radius. This communicates stability and professional rigor.
- **Service Cards**: Use `rounded-lg` (0.5rem) to provide a slightly more approachable feel for patient-facing content.
- **Icons**: Should feature consistent stroke weights and slight rounding on terminals to match the typography.

## Components
- **Primary Appointment CTA**: High-contrast Cerulean background with white text. Use bold weight. Size should be prominent enough to be the primary focal point of the navigation and hero section.
- **Service Cards**: White background with a subtle border. Feature a Cerulean icon in the top left, followed by a `headline-md` and `body-md` description. The entire card should have a subtle lift on hover.
- **Testimonial Blocks**: Utilize a "quoted" layout with a small avatar and `body-lg` italicized text. Use the Soft Mint color for the quotation mark glyph to add a touch of warmth.
- **Input Fields**: Clean, 1px bordered boxes. Focus states should use a 2px Cerulean ring. Labels must be visible at all times (`label-sm`).
- **Doctor/Staff Profiles**: Use high-quality photography with a consistent `rounded-lg` corner treatment. Include a Primary Navy title and a Cerulean sub-label for their specialty.
- **Urgency Banner**: A slim bar at the top of the page in Primary Navy for "Emergency Care" or contact info, using `label-sm` for high-density information.