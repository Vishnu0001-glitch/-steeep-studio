# Steeep Studio

An independent Hyderabad web studio site and seven interactive concept businesses. The Next.js App Router pre-renders the landing page, seven demos and eight detail pages. It uses TypeScript, React, Tailwind CSS, scoped styles, GSAP ScrollTrigger, Lenis, Framer Motion and Lucide.

## Run locally

Use Node 22 and npm. The development dependencies include a project-local Node 22 binary for machines with older system Node versions.

```sh
npm ci
npm run dev
```

Visit [localhost:3000](http://localhost:3000). To verify a release, stop the development server and run the following.

```sh
npm run typecheck
npm run build
npm test
npm start
```

Playwright launches the production build on loopback port 3210. Install Chrome or set `BROWSER_CHANNEL` to an installed Playwright channel such as `msedge`. Leave that port free or ensure it serves the same build. The browser suite checks desktop Chrome, touch emulation with reduced motion and narrow layouts. Screenshots of failed checks go into `test-results`.

Use `npm run format` to format the source. On Windows inside OneDrive, this project skips Next's automatic pre-build cache deletion because synced directories can raise an `EPERM` error. Older local build chunks may remain under `.next`. Vercel and other workspaces retain the normal clean build.

## Set up enquiries before launch

Open [config/studio.ts](config/studio.ts). Enter the studio owner's WhatsApp number in `owner.whatsapp`, with country code and digits only. Enter the studio owner's address in `owner.email`. Both are deliberately blank. Use public business details only. The values are visible to visitors in the browser bundle.

Each contact button builds a message locally. A visitor reviews it and chooses whether to open WhatsApp or their email client. A blank channel offers review and copy only. The site stores no enquiry, sends no mail, and needs no messaging API. A link from a demo adds the concept and category. A pricing row preselects a budget.

The same file holds all studio prices, inclusions and separately billed items. The form and price comparison use the same values. Edit amounts as integer rupees. No registration mark is used.

## Edit the site

- [components/studio](components/studio) contains the showcase, services, process, about copy and enquiry form. Change studio styling in [app/studio.css](app/studio.css).
- [config/projects.ts](config/projects.ts) holds the portfolio order, route names, categories and cover images. The showcase copy follows that order in `Hero.tsx`.
- [app/work](app/work) contains route files and each business's stylesheet. [components/demos](components/demos) contains the interactions, menus, services, class schedule and catalogue.
- [config/stillform.ts](config/stillform.ts) and [config/northline.ts](config/northline.ts) supply the product and property detail routes. Use unique slugs. Photographs follow the order of those arrays.

| Concept | Route | Main experience |
| --- | --- | --- |
| Ember & Oak | `/work/ember-and-oak` | Filter the menu, browse photos, preview a table or WhatsApp enquiry |
| Saffron House | `/work/saffron-house` | Explore courses, reserve a table or plan a private dinner |
| Butter & Bloom | `/work/butter-and-bloom` | Configure a cake, edit a bag and preview pickup |
| FORM Athletics | `/work/form-athletics` | Explore sessions and plans, calculate BMI, preview a trial |
| Maison Muse | `/work/maison-muse` | Compare hair treatments, choose a stylist and appointment |
| STILLFORM | `/work/stillform` | Visit product pages, save favourites, select sizes and simulate checkout |
| Northline Estates | `/work/northline-estates` | Search homes, view galleries and preview a site visit |

All demo businesses, people, prices and locations are illustrative. The demos use local simulations and no personal contact or payment fields. Bags and the fashion wishlist use tab-scoped session storage with an in-memory fallback. BMI inputs and reservation choices remain in component memory. No database, tracking service or third-party embeds are required.

### Assets and accessibility

The site serves local WebPs with responsive sources. Replace both the main file and the `-sm` file to change a photo. See [photography notes and prompts](docs/photography.md). Fontsource supplies Inter, Instrument Serif, Cormorant Garamond, Fraunces and Anton. The font licences ship in [public/fonts](public/fonts). The wordmark, coffee seal and Northline monogram use SVG.

The browser's reduced-motion setting disables smooth scrolling and decorative movement. Use Tab and Enter to navigate, arrow keys on gallery controls and the comparison slider, and Escape to dismiss dialogs.

## Deploy on Vercel

1. Put this directory in a repository and import it as a Next.js project. When importing a larger repository, select the directory containing this package file as the root.
2. Use Node 22, npm and the default Next.js build and output settings. No database or server secrets are needed.
3. For a custom domain, set `NEXT_PUBLIC_SITE_URL` to its full HTTPS origin before building. Otherwise the app uses Vercel's production domain when available. [app/layout.tsx](app/layout.tsx) defines SEO and sharing metadata. [public/share.jpg](public/share.jpg) supplies the sharing image. Concept pages are excluded from search indexing.
4. Review the preview deployment. Verify both owner details and the draft recipient before launching. Open a demo from the studio and return using its enquiry link. Check the share preview and test the final URL on a phone in the intended in-app browsers.
5. Publish the approved deployment. Rebuild after changing configuration or assets.
