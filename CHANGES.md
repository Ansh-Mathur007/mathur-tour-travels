# Mathur Tour & Travels — Motion Design Update

## What changed
- Removed all vehicle photographs from the hero sections across all eight main pages.
- Replaced hero imagery with custom, lightweight HTML/CSS/SVG motion scenes:
  - Home: animated journey route, location core and service cards.
  - Car Rental: animated route planner and pickup/destination markers.
  - Group Trips: layered destination landscape, route and animated location pins.
  - Weddings: abstract celebration arch, rings and drifting petals.
  - Wedding SFX: event stage, light beams and sparkle particles.
  - Gallery: floating abstract gallery frames.
  - About: animated compass, route markers and brand message.
  - Contact: location pin, pulse rings and contact bubbles.
- Added site-wide scroll progress indicator.
- Added staggered scroll-reveal motion to content cards and sections.
- Added subtle button sheen, hover lift, image zoom, animated navigation underline and hero entrance transitions.
- Added gentle pointer-responsive hero glow on desktop.
- Respected `prefers-reduced-motion` and disabled decorative motion for visitors who request reduced motion.
- Kept the official Mathur navy, royal blue, yellow and sky-blue palette.
- Kept vehicle photographs in the fleet/gallery content where they are useful to customers; they are no longer used as hero artwork.

## Checks performed
- All eight hero sections contain zero `<img>` elements.
- All eight pages contain one custom animated hero visual.
- Checked local asset references: no missing local paths found.
- Parsed all nine HTML pages successfully.
- Parsed the stylesheet with no top-level CSS parse errors.
- Checked `assets/site.js` with `node --check`: passed.

## Notes
- This is a static website. Animations use CSS/SVG and do not require a third-party animation library.
- Animations are decorative and do not block navigation, forms or WhatsApp enquiries.
- Real fleet photos remain in the dedicated fleet and gallery sections.
