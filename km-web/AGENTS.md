# kopagmalam — Agent Guide

Customer-facing cafe catalog and ordering experience built with React, Vite, TypeScript, and Tailwind CSS inside Figma Make.

## Product Scope

This app is intended for cafe customers only. It includes:

- Marketing homepage
- Searchable and filterable product catalog
- Product detail and quantity selection
- In-memory shopping cart
- Checkout and order confirmation
- About and contact pages

There is no admin interface, authentication, database, payment provider, or persistent order storage. Do not imply that an order has been sent to a real cafe unless a backend is explicitly added.

## Development Server

A Vite development server is **already running** on `$PORT` (default 8443). You don't need to start it manually.

- Preview URL: The user can access the running app through the preview panel
- Hot reload: Changes to source files are reflected immediately

## Project Structure

This is the canonical project structure. Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

- `src/main.tsx` - React entrypoint; imports `src/index.css` and mounts `src/App.tsx` into the `#root` element
- `src/App.tsx` - Primary application component; contains page state, product data, cart state, and UI components
- `src/index.css` - Global CSS entrypoint, Tailwind CSS v4 import, font wiring, theme values, and shared component classes
- `public/images/kopi-senja-hero.png` - Locally stored hero and featured product photograph
- `DESIGN.md` - Visual system, layout, component, interaction, and responsive design guidance
- `index.html` - Vite HTML shell containing the `#root` element and loading `src/main.tsx`
- `package.json` - Project dependencies and the Vite build, development, preview, and formatting scripts
- `vite.config.ts` - Vite configuration with React, Tailwind CSS v4, and Figma Make plugins plus the `@` alias for `src`
- `.mise.toml` - Toolchain versions for Node.js and pnpm

## Dependencies

- Runtime: React 19 and React DOM 19
- Styling: Tailwind CSS v4 with the `@tailwindcss/vite` plugin
- Build tooling: Vite 8, TypeScript 5.7, and `@vitejs/plugin-react`
- Formatting: oxfmt

Do not add a dependency for functionality that can be implemented cleanly with the existing stack. Icons currently use lightweight inline SVGs.

## Application Architecture

- The app is a single-page React experience without a router.
- The `Page` union in `src/App.tsx` controls the visible view.
- Use the existing `navigate()` helper for view changes and scroll reset.
- Product data is currently static in the `products` array.
- The cart is represented as `Record<productId, quantity>` and is intentionally session-only.
- Prices are stored as integer Indonesian rupiah values and displayed with `formatPrice()`.
- Reuse `ProductCard`, `Checkout`, and `Field` before introducing another similar component.

Keep changes small and consistent with this architecture. If real URLs, browser history, durable orders, or shared data become requirements, introduce the appropriate architecture deliberately rather than extending page state into a pseudo-router.

## Styling

This project uses **Tailwind CSS v4** through the `@tailwindcss/vite` plugin configured in `vite.config.ts`. `src/index.css` imports Tailwind with `@import 'tailwindcss';`. Use Tailwind utility classes directly in JSX and put global CSS or Tailwind v4 theme customization in `src/index.css`. This scaffold does not need a Tailwind config file or PostCSS config.

`src/main.tsx` imports `src/index.css`, so global font wiring belongs in `src/index.css`. Keep CSS `@import` statements first, then add any `@font-face` rules and font-family defaults there.

Tailwind emits utility classes in `@layer utilities`, and CSS outside any cascade layer overrides every layer regardless of specificity. Put global element styles, such as resets and defaults for `body`, headings, `button`, or `input`, inside `@layer base { ... }` so utility classes on those elements still apply. Tailwind's Preflight already applies `box-sizing: border-box`, removes default margins, and sets `font: inherit` on form controls, so do not repeat those rules.

Follow `DESIGN.md` for visual decisions. Important constraints:

- Preserve the warm cream, espresso, forest green, and terracotta palette.
- Do not introduce gradients, neon colors, glow effects, glassmorphism, or generic dashboard styling.
- Use `Instrument Serif` for expressive headings and `DM Sans` for interface and body copy.
- Favor borders, tonal surfaces, photography, and spacing over heavy shadows.
- Keep controls accessible with visible focus styles and meaningful labels.

## Content and Language

- Customer-facing copy is in Indonesian.
- Keep the voice warm, concise, grounded, and conversational.
- Use Indonesian rupiah formatting: `Rp 28.000`.
- Product descriptions should mention ingredients, preparation, or flavor instead of generic marketing claims.
- Preserve the brand name `kopagmalam` in lowercase when used as the wordmark.

## Responsive Behavior

- Start with a usable 320px-wide mobile layout.
- The primary desktop content width is `1240px`.
- Preserve touch targets of approximately 40–48px.
- Product grids should move from one column to two and then three where space allows.
- Keep checkout as one column on small screens and split form/summary on desktop.
- The desktop navigation switches to a compact mobile menu below the `md` breakpoint.

## Images

- Prefer warm, natural cafe photography with honest colors and soft daylight.
- Store generated or brand-critical assets under `public/images/`.
- Always provide descriptive `alt` text for meaningful images; use an empty `alt` only for decorative images.
- Avoid mixing photography with 3D illustrations, glossy renders, or heavily processed imagery.

## Development Workflow

1. Read `AGENTS.md` and `DESIGN.md` before changing UI.
2. Inspect the relevant section in `src/App.tsx` and shared styles in `src/index.css`.
3. Make the smallest coherent change and preserve existing customer flows.
4. Do not start another development server; Figma Make already manages one.
5. For broad TypeScript or UI changes, verify with:

   ```bash
   pnpm run build
   ```

6. Use `pnpm run format` only when formatting the touched files is necessary.

## Definition of Done

- The requested flow works from a customer's perspective.
- Desktop and mobile layouts remain coherent.
- Existing navigation, catalog, cart, and checkout behavior is preserved unless intentionally changed.
- Text and controls maintain sufficient contrast and keyboard focus.
- No gradients, glow effects, or visual styles that conflict with `DESIGN.md` are introduced.
- Broad changes pass `pnpm run build`.
