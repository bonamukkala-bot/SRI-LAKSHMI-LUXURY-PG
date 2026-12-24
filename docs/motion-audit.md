# Sri Lakshmi PGs · Motion audit

The home hero hands off to the hostel cards in one desktop scroll sequence with no spacer. The PG template uses a short photo entrance, a theme fade, active section feedback, animated room prices, meal transitions and a masonry gallery. The shared header, other page titles, footer and 404 use the same easing and type treatment. The form confirms a WhatsApp handoff without claiming that a message was delivered. No business facts or original photos changed.

## Mobile Lighthouse

Scores use Lighthouse mobile on the English static export in headless Edge. Final runs used HTTP compression on localhost. The first three measurements used an uncompressed server, so they include a serving difference. Timing varies with local load.

| Checkpoint | Home performance | Home LCP | Men’s performance | Men’s LCP |
| --- | ---: | ---: | ---: | ---: |
| Baseline | 67 | 1.97 s | 85 | 3.39 s |
| A · shared motion | 68 | 1.96 s | 84 | 3.38 s |
| B · home | 49 | 4.29 s | 83 | 3.38 s |
| C · PG template | 89 | 3.46 s | 87 | 2.27 s |
| D · other pages and controls | 87 | 3.25 s | 87 | 2.27 s |
| E · final per page | 94 | 1.45 s | 94 | 2.27 s |

At baseline and after A through D, accessibility and SEO were 100 on both pages. Best Practices was 100 on home and 96 on Men’s. CLS was below 0.001. Disabling unused prefetch requests resolved the PG console errors. The home image now uses a responsive picture, and PG cards use intersection observers to avoid repeated layout measurements on startup.

| Final page | Performance | Accessibility | Best Practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 94 | 100 | 100 | 100 | 1.45 s | <0.001 |
| Men’s PG | 94 | 100 | 100 | 100 | 2.27 s | <0.001 |
| Women’s PG | 91 | 100 | 100 | 100 | 2.49 s | <0.001 |
| Gallery | 98 | 100 | 100 | 100 | 1.44 s | 0.003 |
| About | 99 | 100 | 100 | 100 | 0.91 s | 0.003 |
| Contact | 100 | 100 | 100 | 100 | 0.91 s | 0.003 |
| FAQ | 99 | 98 | 100 | 100 | 0.91 s | 0.003 |
| Privacy | 99 | 100 | 100 | 100 | 0.91 s | 0.003 |
| Credits | 100 | 100 | 100 | 100 | 0.99 s | 0.005 |
| 404 | 98 | 100 | 100 | 69 | 0.91 s | 0.005 |

The 404 deliberately uses noindex. Women’s LCP cleared the target by about 10 ms. These are local lab measurements. They cannot establish production speed or sustained 60 FPS on a physical phone. Lighthouse also flagged label matching and back/forward cache eligibility in supplementary checks.

## What changes on small screens

- Below 1024px the home hero uses a static photo strip and normal scrolling. The headline and cards no longer track scroll, avoiding large masked repaints and side-to-side travel. Desktop adds no extra scroll height either.
- Touch uses native scrolling. Tilt, magnetic pull, spotlight, the custom pointer and pointer parallax need a fine pointer and hover. Phone PG heroes skip the photo curtain, zoom, blur and opening-year counter. Short line and chip entrances keep the actions available quickly.
- Gallery images already in view stay visible through hydration. Phone tiles use 400px WebP derivatives. Original images remain in the lightbox. Decorative loops and gallery and room scroll effects were removed to keep the focus on the photos. The marquee, location ring and multi-photo dish stop outside their own viewports. Reduced motion shows a wrapped amenities list, steady photos and final counts.
- Mobile hides back-to-top to leave the action bar and chat clear. The launcher breathes for ten seconds and remembers the teaser for the session. All commute distances are estimates, so the existing illustration stays static until a distance is marked verified.

## Verification

Lint, 266 tests and the static export passed. Browser checks covered 360, 390, 768, 1024 and 1440px for nine English and nine Telugu routes plus the shared 404. Keyboard checks covered navigation, language switching, meal tabs, FAQs, gallery focus restoration, chat and both enquiry forms. WhatsApp handoffs were intercepted locally. No message was sent. No live analytics delivery or deployment was tested.
