# Winograd

Use Node 22.14+ or 24 and npm. Copy .env.example to .env.local and run npm install, npm run dev. Open http://localhost:3000. Use npm run lint, npm run format, npm run build and npm start for release testing. The offline workspace used cached packages. Generate and commit a lockfile with a networked npm install before release.

## Configuration

Edit site.config.ts for contact and location defaults. Set NEXT_PUBLIC_SITE_URL without a trailing slash. Set NEXT_PUBLIC_PHONE with country code and NEXT_PUBLIC_EMAIL to the public inbox receiving inquiries. Use a public https://calendly.com/... scheduling link for NEXT_PUBLIC_CALENDLY_URL and a Loom share or embed link for NEXT_PUBLIC_LOOM_URL. Missing links show the callback form and demo respectively.

Configure RESEND_API_KEY and RESEND_FROM (a verified sender address) only on the server. Contact posts JSON to /api/contact. Email failures are visible and never count as conversions. The honeypot and per-instance Netlify IP limit supplement host rate limiting. Enable the latter before launch. The separate /demo is local only, including photo selection.

NEXT_PUBLIC_META_PIXEL_ID is numeric. NEXT_PUBLIC_GA_ID starts with G-. Leave both blank until the privacy text and applicable consent controls are ready. When configured, scripts load only after opt-in. Cookie settings lets visitors withdraw consent. Test both choices. Successful contact requests and Calendly scheduled messages emit Meta Lead and GA4 generate_lead. Verify in test event dashboards.

## Hosting

Import the folder as a Next.js project on Vercel, set environment variables, use npm run build and preview before attaching the domain. Netlify builds the static export and serves the same POST route via netlify/functions/inquiry.ts. Do not publish the repository root as static files.

For static hosting run npm run static and publish out/. The isolated export omits the POST route. Set NEXT_PUBLIC_CONTACT_ENDPOINT to a deployed compatible endpoint allowing your origin and JSON POST, returning JSON with ok true only on delivery. Without it, the form cannot send. Never embed server credentials. Redeploy after public setting changes.

## Before launch

Confirm the business contact settings and lead qualification terms in site.config.ts. Set NEXT_PUBLIC_LEGAL_NAME once the LLC name is confirmed. Copyright follows the calendar year. Review the privacy and terms drafts before launch. Generated studio.webp and 0.webp through 2.webp are illustrations, not client work. /og.png generates a 1200 by 630 preview from studio.webp. Adjust --accent in app/style.css and retest contrast. Manrope is bundled under the OFL. Geist is local to the pinned Next package. Verify paths before upgrading.

Run npm run check:mobile after installing Playwright Chromium with npx playwright install chromium and starting the production server. Test keyboard navigation, reduced motion, email receipt and booking attribution manually. Run Lighthouse mobile against the public preview on all routes, aiming for 95+ per category.

## Netlify release checks

Use netlify.toml for pricing and callback delivery. The build must run at the repository root. Set RESEND_FROM and RESEND_API_KEY for Functions. Set public values for Builds. Confirm a real pricing inquiry and a callback arrive with different subjects and verify booked events once per Calendly event. Use a preview deploy and submit test data before production. The marketing site does not itself run client ad campaigns, send client SMS alerts or compile weekly reports.

The 4:5 Higgsfield ads in public/ad0.webp, ad1.webp and ad2.webp are examples. Never present them as real client results. Match each hook to the corresponding service URL. Compare creative variants within the same service and audience. Measure qualified requests per dollar and actual jobs booked with shop feedback. Exclude demo submissions.

On Netlify, keep form detection enabled. When the Next.js endpoint reports missing Resend configuration, the form submits to Netlify Forms under shop-inquiry. Monitor the Forms inbox until Resend delivery is verified.
