# Steeep Studio

This is the existing Hyderabad studio portfolio, updated in place. Next.js pre-renders the studio, seven concept sites and eight product and property pages. The enquiry endpoint uses the Node runtime. The site uses React, TypeScript, Tailwind, scoped CSS, Lenis, GSAP ScrollTrigger, Framer Motion and Lucide.

The [live contact form](https://steeep-studio.vercel.app/#contact) opens a prefilled draft in WhatsApp or the visitor’s email app. The visitor reviews the draft and chooses Send. Vercel stores the public recipients in `NEXT_PUBLIC_BUSINESS_WHATSAPP` and `NEXT_PUBLIC_BUSINESS_EMAIL` for Preview and Production. To change them, update both environments and redeploy. A fresh local checkout needs those values in `.env.local` to enable the same links. Server-side delivery through Resend remains optional.

## Local development

Use Node 22 and npm. A development dependency supplies Node 22 for npm scripts on machines with an older global version. Copy [.env.example](.env.example) to `.env.local` if you want to set values. Leave missing contact details blank.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Stop dev and production servers before rebuilding. For a release check, run the following in order.

```sh
npm run lint
npm run typecheck
npm run build
npm test
npm start
```

The lint script checks Biome errors. `npm run format` uses Prettier. Playwright starts the production server on loopback port 3210. Leave this port free or run the same build there. Use installed Chrome or set `BROWSER_CHANNEL` to an installed channel such as `msedge`. Tests cover desktop, touch emulation with reduced motion, eight widths, navigation, simulations, enquiry validation, reference history and mocked email responses. Browser tests use synthetic data. Keep real delivery disabled when testing. Failure screenshots go to `test-results`.

In a Windows OneDrive workspace, Next's directory cleanup can fail on reparse points. Here the prebuild script clears generated response files under `.next/server/route-cache` so `next start` cannot return a previous homepage after rebuilding. Other workspaces keep normal Next cleanup.

## Configure the business

Use [config/studio.ts](config/studio.ts) for pricing, inclusions, separate expenses, approved policies, optional legal URLs, founder, case studies and reviews. The three starting prices are integer rupees. Put only confirmed features from lower tiers into `inherits`. Empty lists make no inheritance promises. The FAQ is in [config/questions.ts](config/questions.ts). No registration mark is displayed.

Public settings are embedded at build time. Use the business owner's own contact details. Keep visitor information out of these settings. Never prefix Resend secrets with `NEXT_PUBLIC_`.

| Variable | Value and activation |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Full HTTPS origin, without a subpath. Used for SEO, sharing and redirect targets. Falls back to Vercel's production domain or localhost. |
| `NEXT_PUBLIC_BUSINESS_WHATSAPP` | Verified business number with country code, digits only. Enables wa.me, the floating button and direct links. |
| `NEXT_PUBLIC_BUSINESS_EMAIL` | Public destination inbox. Enables direct email and the email-app fallback. |
| `RESEND_API_KEY` | Private server key with sending permission. Required for in-site email. |
| `RESEND_FROM_EMAIL` | Server sender address on a verified Resend domain. Use the plain email address. |
| `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_LINKEDIN_URL` | Full HTTPS business profile URLs. Missing profiles are hidden. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console HTML verification token only. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Valid GA4 measurement ID beginning with `G-`. |
| `NEXT_PUBLIC_ANALYTICS_ENABLED` | Defaults to `false`. Set to `true` only after configuring GA and reviewing consent. |
| `REDIRECT_FROM_HOSTS` | Optional comma-separated old hostnames without protocols, paths or wildcards. Leave blank until domain verification. |

The founder introduction needs a name and introduction. Add the role, skills, experience, portrait and social URLs only with approval. Place photos and case screenshots under `public` and reference them with site-relative paths. Use the `CaseStudy` and `Testimonial` types to add verified material. Keep lists empty until evidence, permission and genuine live links are available. Add privacy and terms URLs only after those pages work.

### Enquiry delivery

Visitors can review and copy their brief even without contact details. A valid business number opens WhatsApp with an encoded message. Visitors control sending. Email and phone are optional for WhatsApp. The email endpoint requires a reply address. Configure all three email values before building, and keep them available at runtime. Without a sender or key, a configured public inbox still offers an email-app handoff. Check that a supported email app is installed on the visitor’s device if that handoff fails.

[The route](app/api/enquiry/route.ts) checks origin, content type, body size, a honeypot, field lengths, allowed choices and formatting. A per-process guard limits valid delivery attempts to five per minute per hashed Vercel address, using a shared local bucket outside Vercel. It resets on cold starts and cannot coordinate multiple instances. For higher traffic consider a shared rate limiter at the edge. The app keeps no enquiry database or submission logs. Messages go to the configured provider and mailbox only after the visitor chooses Send email.

[The server mail helper](lib/mail.ts) calls [Resend's send endpoint](https://resend.com/docs/api-reference/emails/send-email) with a fixed recipient, a validated reply address and a stable [idempotency key](https://resend.com/docs/dashboard/emails/idempotency-keys) for identical payloads. A success state requires an accepted response with an ID. Inbox delivery can still fail later. On timeout or error the visitor can retry, copy the brief or open their email app. Verify sender DNS and delivery to the owner's inbox with approved test data before launch.

### Analytics and privacy

After configuring the measurement ID, turn off automatic enhanced measurement of forms, history and outbound links in the GA stream. Review the privacy notice and [Google's consent guidance](https://developers.google.com/tag-platform/security/guides/consent) before enabling analytics. With both settings configured, visitors may opt in from the footer. The Google script is loaded only after opt-in. Turning it off updates consent and reloads the page. The choice is stored locally when storage is available.

[Analytics](components/Analytics.tsx) sends named actions with a known project slug, package name or channel where relevant. It strips query strings and fragments from page locations, omits referral data and excludes form fields. Events are `whatsapp_click`, `email_enquiry_success`, `package_select`, `demo_visit`, `similar_website`, `free_quote` and `contact_conversion`. WhatsApp and email-app conversions count handoffs. Only the server email event confirms provider acceptance.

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

## Vercel and a custom domain

1. Keep production unchanged until approval. Use the existing project's Next.js preset, Node 22, npm, default output directory and `npm run build`. This app needs a server function for email.
2. Add the appropriate environment variables in the project settings for each intended environment. Rebuild after changing them. Check a private preview first, with test data and analytics off. Confirm the hero, all seven live demos, the send and fallback states, and the social card.
3. When authorised, add a domain under the Vercel project's Settings → Domains. Follow the [Vercel domain setup guide](https://vercel.com/docs/domains/working-with-domains/add-a-domain). Copy only the records Vercel shows for the selected domain to its DNS provider. Preserve existing mail records. Wait for verification and HTTPS before redirecting traffic.
4. Set `NEXT_PUBLIC_SITE_URL` to the final origin. Configure any verified old hostnames attached to this project in `REDIRECT_FROM_HOSTS`. Redirects are permanent, retain paths and skip previews and the target hostname. Avoid a conflicting reverse redirect at the registrar or Vercel.
5. After explicit approval, deploy the reviewed build with the intended production settings. Check canonical URLs, `/robots.txt`, `/sitemap.xml`, `/share.jpg` and the origin of the Open Graph image. The sitemap includes the studio. Fictional concept pages are intentionally noindex. Verify the Search Console property and submit the sitemap.
6. On a real phone, test a shared link in WhatsApp and Instagram. Confirm the destination account and email delivery with the owner. If analytics is enabled, check consent and events using GA DebugView without entering personal data.
