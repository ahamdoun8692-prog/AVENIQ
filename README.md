# AVENIQ — Beyond Digital.

Multilingual React website for AVENIQ, built with Vite, TypeScript, React Router, Tailwind CSS, Framer Motion and Supabase.

## Local development

1. Install Node.js 20.19+ or 22.12+.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and add the public Supabase project URL and anon key to enable contact submissions.
4. Apply the SQL migrations in `supabase/migrations/` to the Supabase project, in filename order.
5. Run `npm run dev`.

The public environment variables are `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Never put a Supabase service-role key in the frontend or a `VITE_` variable. The contact table allows anonymous inserts only; it has no public read policy.

The homepage has no contact form. Its “THE NEXT MOVE” service cards lead to the dedicated Contact page with the chosen service preselected. The contact form includes browser validation and a honeypot. These are basic spam deterrents, not a substitute for server-side rate limiting or CAPTCHA if the form becomes a target.

## Languages and routes

French, English and Arabic are available under `/fr`, `/en` and `/ar`. The selected language is stored in local storage, and Arabic pages set the document direction to RTL. Vercel rewrites are included for client-side routes.

## Brand assets and editable content

The header and footer display only the supplied AVENIQ mark. The transparent image is `public/images/aveniq-mark.png`; it is also used as the site favicon and in the once-per-entry white preloader. The preloader holds for about 1.5 seconds and fades out over 0.7 seconds; reduced-motion preferences skip its delay and animation.
The About section uses the supplied creative workspace image at `public/images/aveniq-about-workspace.png`.

Service descriptions, package details, business terms and translations live in `src/content.ts`. Legal routes are present, but legal copy is clearly marked as pending owner review. Replace those placeholders with approved content before publishing; the site does not claim legal compliance.

The homepage uses the supplied `public/images/aveniq-home-background.png` as a darkened background from the hero through the “The Next Move” section. Other homepage sections and all other routes keep their normal backgrounds. Framer Motion provides once-only, viewport-triggered reveals: left/right content enters horizontally, centered content rises gently, and cards stagger; reduced-motion preferences are respected. Abstract grid/orbit effects remain removed. Portfolio preview thumbnails use WordPress.com mShots to capture the supplied public project URLs; replace these remote assets with approved, self-hosted images if preferred.

## Contact details

WhatsApp: +212 635-410706  
Instagram: [@aveniq.bolt](https://www.instagram.com/aveniq.bolt/)
