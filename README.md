# NexaSphere — multilingual content website

A Next.js website starter for English, Hausa and Arabic content, with responsive design, article pages, SEO metadata, sitemap, robots.txt, AdSense placeholders and a Supabase-powered CMS.

## Requirements
- Node.js 18.17+ (Node 20 LTS recommended)
- A Supabase project for persistent CMS publishing
- GitHub account and Netlify or Vercel account for deployment

## Run locally
1. Install Node.js.
2. Extract this ZIP and open the `nexasphere` folder in a terminal.
3. Run `npm install`.
4. Copy `.env.example` to `.env.local`.
5. Add your Supabase project URL, anon/public key and final site URL.
6. Run `npm run dev`, then open http://localhost:3000.

Without Supabase environment values, the public site displays five built-in sample articles. The CMS needs Supabase to save content persistently.

## Connect the CMS
1. Create a project at https://supabase.com.
2. In Supabase SQL Editor, run the complete contents of `supabase/schema.sql`.
3. In Supabase Authentication > Users, create your administrator user.
4. Copy Project URL and anon/public key from Project Settings > API into `.env.local`.
5. Restart the development server and open `/admin`.
6. Sign in with the admin user. You can create, edit, publish/unpublish and delete articles in English, Hausa and Arabic.

The included row-level security policies allow authenticated users to write. For a production site with multiple users, restrict write access to a dedicated admin role/user ID before launch. Never put the Supabase service-role key in a browser or `NEXT_PUBLIC_` variable.

## Deploy to Vercel
1. Push the project to a GitHub repository.
2. In Vercel choose Add New > Project and import the repository.
3. Framework preset: Next.js. Build command: `npm run build`.
4. Add the same environment variables from `.env.local` in Project Settings > Environment Variables.
5. Deploy. Add your custom domain in Settings > Domains and follow the DNS instructions.

## Deploy to Netlify
1. Push the project to GitHub and import it into Netlify.
2. Build command: `npm run build`. Publish/deployment is handled by Netlify's Next.js runtime integration.
3. Add environment variables in Site configuration > Environment variables.
4. Deploy and add your custom domain under Domain management.

## Custom domain and SEO
- Set `NEXT_PUBLIC_SITE_URL` to the final canonical HTTPS domain, with no trailing slash.
- Next.js generates `/sitemap.xml` and `/robots.txt` from `src/app/sitemap.ts` and `src/app/robots.ts`.
- Article pages emit Article JSON-LD structured data and per-page metadata.
- Update brand details, social profiles and legal copy before publishing.
- Add Search Console property and submit `https://YOURDOMAIN/sitemap.xml`.

## Google AdSense preparation
1. Replace the placeholder in `public/ads.txt` with the exact publisher line supplied by your AdSense account.
2. Add `NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-...` only after you have your publisher ID.
3. Add the official AdSense script and responsive ad units only after account setup; follow the current code Google gives you. The site contains clearly marked ad placement areas.
4. Publish substantial original content, complete About/Contact/Privacy pages, test navigation, and ensure the site offers a good user experience.
5. Apply through AdSense. Approval is determined by Google and is not guaranteed.

## Important launch checklist
- Translate and review all content; sample articles are starter examples, not a substitute for a real editorial library.
- The public sample data fallback is English-first in the article detail route. For fully translated public article pages, populate Supabase with all three language fields and add a server-readable language preference strategy (for example, locale routes `/en`, `/ha`, `/ar`). The header switcher currently changes interface labels and direction; the CMS stores all three article versions.
- Connect a real contact form provider (Netlify Forms, Formspree or your own API); the contact form is currently a front-end demonstration and does not transmit messages.
- Review the Privacy Policy and Terms with respect to your actual analytics, cookies, ads, location and applicable laws.
- Add cookie/consent management where required by your audience and advertising setup.
- Configure backups, monitoring, rate limits and stricter CMS admin authorization before production.
- Run `npm run build` before deploying.
