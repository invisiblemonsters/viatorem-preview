Viatorem — v7-exp (experimental branch built from v6)
=====================================================

Static site, no build step. Upload everything in this folder (including
the fonts/ folder) to the web root. The live preview is still v6.

What changed versus v6
----------------------
Copy: none. Every visible string, attribute, and meta tag comes from the
live site. The only non-live strings are the existing form-status
messages.

Type
- Fonts are self-hosted and subset to Latin. Libre Caslon Text is now
  the variable cut (400-700), so headings use a real 600 instead of
  a 700 picked by the browser. Jost is variable 400-600.
- Metric-matched fallback faces, font-display: swap, and preloads for
  the three font files. Measured layout shift is 0.
- Old-style figures in running text; lining figures in stats and the
  forecaster.
- ALL-CAPS serif lines get a little letter-spacing.
- text-wrap: balance on headings, pretty on paragraphs;
  hanging-punctuation (Safari only); measures capped near 33-34em.
- Spacing on a 1.6rem rhythm scale.

Window
- Faint film grain on the glass, an inner top highlight, and a soft
  drop shadow. The glass is a little darker at the top so the hero
  stays legible over the bright sky.
- Title bar: close box on the left, zoom and collapse boxes on the
  right, pinstripes on either side of the title, and a resize grip in
  the bottom-right corner. All decorative and aria-hidden.

Navigation and interaction
- Smooth anchor scrolling (off when reduced motion is set).
- The menu link for the section in view gets aria-current plus an
  underline.
- On wide screens (1100px and up) a four-tick rail sits in the left
  margin, outside the window. It shows the existing nav label on hover,
  is aria-hidden, and is skipped by Tab.
- Hover/focus/active states: underlines draw in, arrows nudge, and
  focus rings are visible.
- Arrows are drawn hairlines so they look the same on every system.
  The original characters stay in the HTML.
- Below-the-fold blocks fade in on scroll. This never runs without JS
  or with reduced motion set, so nothing is hidden in those cases.
- Forecaster sliders have a filled track, a square thumb, a focus
  ring, and aria-valuetext. The formulas are unchanged.
- Pricing buttons show a drawn checkbox. The service detail panel
  fades in its new text.
- Dialog: focus trap, Esc to close, focus returns to the button that
  opened it, and the page behind it doesn't scroll. Honest
  "not connected" behaviour is unchanged.

Markup and accessibility
- Fixed invalid <dl> markup (dd before dt, <p> inside dl).
  The live values now sit in <output>.
- aria-describedby on the dialog, arrows aria-hidden, a forced-colors
  fallback, and a print stylesheet.

Performance
- Background image: AVIF 30,041 B, WebP 32,534 B, JPEG 80,984 B,
  served through <picture>. v6 shipped a single 104,368 B JPEG.
  Chrome loads the AVIF.
- The photo's average colours paint first, so there is no navy flash
  while it loads.
- Fonts: 72,256 B from this origin, versus about 101,000 B from Google
  plus two extra origins in v6.

Meta
- Description and Open Graph tags use the live hero paragraph and
  title. Monogram favicon (favicon.svg, apple-touch-icon.png).
- og:image and canonical point at https://viatorem.com/. They only
  resolve once these files are uploaded there.
- No noindex in this folder. A preview push should add it.

Text fidelity
-------------
129 unique strings checked against the live viatorem.com source
(visible text, title, meta, aria/placeholder attributes, and JS strings
that reach the page): 124 found verbatim, 5 are the allowed
form-status messages, 0 missing.

Not done on purpose
-------------------
- No skip link, no aria-label="Close", and no tooltip titles. Each
  would add words that are not on the live site.
- No sticky navigation inside the window and no inner scrolling.
- No real small caps. Libre Caslon has no smcp feature, and synthetic
  small caps look worse than plain caps.
- No higher-resolution photo. The only source is 1280x720.

Form configuration
------------------
Open script.js and set ONE of these at the top:
  FORM_ENDPOINT - a form service URL that accepts a POST
  CONTACT_EMAIL - mailto: fallback
If both stay empty, the form says it is not connected. It never fakes a
confirmation.

Font licences: SIL Open Font License, copies in fonts/.
