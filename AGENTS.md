# Sri Lakshmi PGs

These rules apply to all work in this repository.

Sri Lakshmi PGs operates a Men's PG and a Women's PG in Hyderabad. This is a content-only marketing website for paying guest accommodation. Do not add a backend, database, or login.

## Stack and deployment

- Use Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, and Lenis for smooth scrolling.
- Configure Next.js for static export with `output: "export"`. Target Vercel for deployment.

## Content and components

- Store all business content, including rooms, prices, amenities, FAQs, contact details, and reviews, in `/src/data/*.ts`. Never hardcode business content in components.
- Use one reusable `PgPage` template for both `/mens-pg` and `/womens-pg`.
- Keep components small and typed. Remove unused code and dependencies.

## Design, accessibility, and performance

- Design mobile-first at 360px wide, then scale up for larger screens.
- Give every page a unique title, description, Open Graph tags, and canonical URL.
- Use semantic HTML, exactly one H1 per page, alt text on every image, accessible contrast, and visible focus states.
- Respect `prefers-reduced-motion` for all animations and smooth scrolling, including Framer Motion and Lenis.
- Use `next/font` for fonts and WebP for images. Lazy-load images below the fold.

## Verification

After every task, run lint and build. Fix any errors and rerun the checks before finishing.
