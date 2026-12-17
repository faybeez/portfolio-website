# Faybeata’s portfolio

The Next.js App Router serves Home at `/`. The page in `app/page.tsx` composes Header, Hero and AboutMe. Each component has a matching CSS Module in `components/`. The root layout loads Unbounded 600 and Albert Sans 500 with `next/font`. Shared colours and typography live in `app/globals.css`.

## Local development

Run `npm ci` and `npm run dev`, then open [localhost:3000](http://localhost:3000). Next.js needs access to Google Fonts when it first compiles the fonts. Browsers load the resulting files from the site.

Run `npm run lint`, `npm run build` and `npx tsc --noEmit` to check the project. The build generates the route types used by the root layout.

## Hero portrait

Add a transparent, square WebP at `public/images/faybeata-speaking.webp` (ideally 1200 × 1200 px). Use a cutout with the speaker on the right and the raised hand reaching left. Leave the bottom left transparent so the subject clears the About Me heading. The desktop divider masks the lower edge.

Set `hasPortrait` to `true` in `components/Hero.tsx` and check the alt text against the photograph. Until then, a CSS placeholder reserves the same space without requesting the file.

The location pin and angled divider use CSS. Projects and Experiences are text labels until those sections exist.

## Header contacts

Edit [links.json](public/info/contact/links.json) to set the order, labels and destinations. Use full `https://` URLs for profiles and `mailto:` for email. A blank `href` displays the icon without a link.

To add a contact method, place its SVG in `icons/`, import it in [Header.tsx](components/Header.tsx) and register it in `contactIcons`. Use the same key in the JSON `icon` field. SVGR renders the SVG inline. Use `currentColor` for the fill or stroke to inherit the burgundy and orange states.
