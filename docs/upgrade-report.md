# Steeep Studio update report

The approved update is live at [Steeep Studio](https://steeep-studio.vercel.app/). The contact section and footer use the public WhatsApp number and email address configured in Vercel. The contact form opens a prefilled draft for the visitor to send. No test messages or payments were sent.

## 1. Improvements

- The hero keeps the original logo, cream paper texture, orange italic type and interactive concept carousel. The new copy, starting price and both CTAs lead to the work and contact sections. Arrow keys, manual controls, swipe, pause and reduced motion are supported.
- Selected Work opens with four concepts and expands to seven. Every project has feature copy, a working demo, a similar-site action, and real desktop and mobile captures from the demo. The seven brands and eight detail pages remain independent. All reservations, checkouts and demo enquiries remain simulations.
- The pricing rows retain ₹4,999, ₹9,999 and ₹19,999 starting prices, explain the differences, recommend Business, list separate expenses and set the selected budget. Inheritance is explicit in configuration. Only confirmed inclusions appear. There are no implied delivery, revision or ownership promises.
- The About copy introduces the Hyderabad studio. Conditional founder, case study and review sections are ready for approved content. Twelve FAQs share the service accordion. The footer contains studio and service navigation, location, configured contacts, current year and back-to-top control.
- The contact flow validates the brief and shows a review before handoff or delivery. The visitor can copy it at any time during review. A configured business number enables WhatsApp links, a floating control and formatted messages. A configured public email enables an email-app fallback. Server email requires the sender and key as well.
- The email handler validates request size, origin, type, accepted choices and fields. A hidden field, a bounded in-memory rate limit, client submission lock and [Resend idempotency](https://resend.com/docs/dashboard/emails/idempotency-keys) help prevent spam and duplicates. Only a provider response with an ID displays acceptance. No third-party email SDK or runtime dependency was added.
- Configurable domain, canonical links, robots, sitemap, page metadata, social preview, favicon and organization JSON-LD use verified information. Concept pages remain excluded from the search index. GA4 is optional with explicit opt-in, a withdrawal control and seven event types. Tracking payloads exclude contact text, query strings and form details.
- The site loads the scroll engine on interaction, uses a smaller Framer Motion animation entry point, prioritises the hero image, defers portfolio covers and loads demo-specific local fonts. It uses WebP previews, a smaller paper texture and Next's experimental inline CSS option. Biome is a development dependency.

## 2. Bugs fixed

- Removing a design reference replaces the current URL without the project parameter. Automatically chosen categories clear, while manually entered fields, features and budget survive removal. A refresh stays clear. Other query parameters remain intact. Browser history updates the reference.
- Fragment navigation now preserves the Next route history in reduced-motion mode. This fixes the case where Back restored a demo URL while the studio stayed on screen. Anchor navigation moves focus before scrolling so it cannot steal focus when a visitor starts typing.
- The reduced-motion carousel control now has stable server and client markup. Its visibility is handled in CSS. Updated buttons specify the correct form behaviour, and filter and property search controls have semantic containers.
- Local Windows OneDrive builds had served old HTML after a rebuild. The prebuild step now clears only generated route response files there. Testing also caught incorrect demo font paths during CSS inlining. Route-scoped local fonts address that issue. Attaching their styles directly to the demo pages also restored top-of-page navigation when opening a demo from deep in the portfolio.

## 3. Files changed

The following paths are relative to the project root. Local reports, test outputs, caches and development credentials are excluded from the source archive.

- `.env.example`
- `README.md`
- `app/api/enquiry/route.ts`
- `app/error.tsx`
- `app/globals.css`
- `app/icon.svg`
- `app/layout.tsx`
- `app/page.tsx`
- `app/robots.ts`
- `app/sitemap.ts`
- `app/studio.css`
- `app/template.tsx`
- `app/work/butter-and-bloom/page.tsx`
- `app/work/cormorant.ts`
- `app/work/demos.css`
- `app/work/ember-and-oak/page.tsx`
- `app/work/form-athletics/page.tsx`
- `app/work/form-athletics/style.css`
- `app/work/layout.tsx`
- `app/work/maison-muse/page.tsx`
- `app/work/northline-estates/[home]/page.tsx`
- `app/work/northline-estates/page.tsx`
- `app/work/saffron-house/page.tsx`
- `app/work/stillform/[item]/page.tsx`
- `app/work/stillform/page.tsx`
- `components/Analytics.tsx`
- `components/Dialog.tsx`
- `components/Mark.tsx`
- `components/Motion.tsx`
- `components/Photo.tsx`
- `components/demos/Basket.tsx`
- `components/demos/Bloom.tsx`
- `components/demos/Form.tsx`
- `components/demos/Muse.tsx`
- `components/demos/Nav.tsx`
- `components/demos/North.tsx`
- `components/demos/Oak.tsx`
- `components/demos/Saffron.tsx`
- `components/demos/Still.tsx`
- `components/demos/Tools.tsx`
- `components/onInteraction.ts`
- `components/scrollEngine.ts`
- `components/studio/Body.tsx`
- `components/studio/Contact.tsx`
- `components/studio/Credentials.tsx`
- `components/studio/Direct.tsx`
- `components/studio/Hero.tsx`
- `components/studio/Reference.ts`
- `components/studio/Work.tsx`
- `config/questions.ts`
- `config/site.ts`
- `config/studio.ts`
- `docs/upgrade-report.md`
- `lib/enquiry.ts`
- `lib/mail.ts`
- `next.config.ts`
- `package-lock.json`
- `package.json`
- `public/paper.webp`
- `public/previews/butter-and-bloom-phone.webp`
- `public/previews/butter-and-bloom.webp`
- `public/previews/ember-and-oak-phone.webp`
- `public/previews/ember-and-oak.webp`
- `public/previews/form-athletics-phone.webp`
- `public/previews/form-athletics.webp`
- `public/previews/maison-muse-phone.webp`
- `public/previews/maison-muse.webp`
- `public/previews/northline-estates-phone.webp`
- `public/previews/northline-estates.webp`
- `public/previews/saffron-house-phone.webp`
- `public/previews/saffron-house.webp`
- `public/previews/stillform-phone.webp`
- `public/previews/stillform.webp`
- `public/share.jpg`
- `scripts/prepare-build.mjs`
- `tests/enquiry.spec.ts`
- `tests/journeys.spec.ts`
- `tests/layout.spec.ts`
- `tests/studio.spec.ts`

## 4. Environment settings

Use [.env.example](../.env.example) and the [configuration guide](../README.md). Rebuild after changing public variables or enabling email delivery.

| Purpose | Variables |
| --- | --- |
| Production origin and optional old hosts | `NEXT_PUBLIC_SITE_URL`, `REDIRECT_FROM_HOSTS` |
| Public contact methods | `NEXT_PUBLIC_BUSINESS_WHATSAPP`, `NEXT_PUBLIC_BUSINESS_EMAIL` |
| Private Resend configuration | `RESEND_API_KEY`, `RESEND_FROM_EMAIL` |
| Public social accounts | `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_LINKEDIN_URL` |
| Optional search and analytics | `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`, `NEXT_PUBLIC_ANALYTICS_ENABLED` |

## 5. Still needed from the business

- WhatsApp and email-app enquiries are active. For optional server-side delivery, configure a verified sender address and a Resend key in the server environment.
- For public profiles, supply genuine Instagram and LinkedIn URLs. Founder details, photograph, introduction, experience, skills and links remain hidden until provided.
- Confirm package inheritance, turnaround, revisions, support, payment schedule, maintenance charges, ownership and any exact third-party prices before publishing those terms. Provide real case studies, screenshots, results, approved testimonials and optional legal page URLs when available.
- The current site origin is used for the release check. A custom domain, old host list, Search Console verification, analytics ID and consent approval are optional future configuration.

## 6. Verification

The production build compiled with Next.js 16.5.3 and generated all 22 static outputs. The email endpoint runs dynamically. TypeScript, Biome error checks and the Git whitespace check passed. Playwright reported **36 passed (2.2m)** across its desktop and touch projects.

The eight viewport widths were 320, 375, 390, 430, 768, 1024, 1440 and 1920 pixels. The 16 routes comprised the studio, seven concept landing pages, four STILLFORM product pages and four Northline property pages. Checks covered local link targets, overlapping actions, overflow, missing responses, browser errors, keyboard navigation, mobile menu, carousel, previews, package buttons, services, FAQs, removal, refresh, Back and Forward. The journeys exercised café, restaurant, bakery, fitness, salon, fashion and real-estate interactions.

A separate, locally configured QA build used synthetic contact settings and intercepted requests at 390 and 1440 pixels. Both runs verified chat visibility, contact links, prefilled text, required email, loading, failure, fallback availability, retry, duplicate prevention, opt-in and event payloads. Isolated handler tests mocked Resend and exercised malformed requests, honeypot, rate limiting, provider failure, timeouts and acceptance. Test settings are absent from the final build.

After the contact details were configured, eight focused tests passed. Checks on the live site at 320, 390 and 1440 pixels verified both recipients, prefilled messages, the floating WhatsApp link and the contact and footer links. The tests intercepted both handoffs before sending.

### Lighthouse before contact activation

Lighthouse 12.8.2 measured the homepage in local headless Chrome on a production build, using simulated throttling. Mobile performance over three runs was 93, 90, 93. The table uses the middle mobile run by performance score and one desktop preset run. The 90+ target applies to each category.

| Preset | Performance | Accessibility | Best practices | SEO | Largest contentful paint | Total blocking time | Layout shift |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 93 | 100 | 100 | 100 | 3.1 s | 90 ms | 0 |
| Desktop | 100 | 100 | 100 | 100 | 0.8 s | 50 ms | 0 |

The initial mobile run scored 62 for performance. The optimized build loaded the hero photo and paper texture on first view. The remaining work images are deferred until visitors approach the portfolio. The audit used the production origin for metadata and ran before the contact links were enabled.

## 7. Remaining limits

The reported homepage scores reached the target. The demos were tested for usability, links, loading and layout. Lighthouse scores cover the studio homepage only.

The measurements are local lab results. Real WhatsApp delivery, email receipt, live analytics and device-specific in-app browsers require real accounts and physical-device verification. App handoffs can measure a click only. A provider acceptance does not guarantee inbox placement. Rate limiting is process-local and may reset or vary across serverless instances. For high traffic add a shared edge limit. No legal documents or customer endorsements were generated.

## 8. Deployment after approval

Keep the existing Vercel project and Next.js preset. Set the intended environment values, use Node 22 and run `npm ci`, `npm run lint`, `npm run typecheck`, `npm run build` and `npm test`. Review a private preview and verify the actual recipient and sender before a production release. The [README](../README.md) includes domain, DNS, redirect, verification, provider and consent checks. Use [Vercel's domain setup](https://vercel.com/docs/domains/working-with-domains/add-a-domain) for the DNS records assigned to the chosen domain. Publish only with the owner's approval.
