# Amit Kamble - AI Engineer Portfolio

A dark, electric-blue themed AI Engineer portfolio built with Next.js 16, TypeScript, Tailwind CSS, and Framer Motion.

> **Optional:** set `NEXT_PUBLIC_SITE_URL` in your Vercel project settings to your production domain (e.g. `https://your-domain.com`) so canonical URLs, Open Graph tags, `robots.txt`, and `sitemap.xml` use the right host. If unset, the site falls back to Vercel's auto-detected production URL.

## Contact form

The contact form supports [Formspree](https://formspree.io) (free tier) so messages are delivered without the visitor needing a mail client.

1. Create a free Formspree form and copy its ID (the part after `/f/` in the endpoint, e.g. `xyzabcd`).
2. Add an environment variable named `NEXT_PUBLIC_FORMSPREE_ID` with that ID — locally in `.env.local`, and in Vercel → Project → Settings → Environment Variables.

If `NEXT_PUBLIC_FORMSPREE_ID` is not set, the form gracefully falls back to opening the visitor's email client via `mailto:`.

## Getting Started

Install dependencies:

```
npm install
```

Run the development server:

```
npm run dev
```

Build for production:

```
npm run build
```

## Assets

Place the resume PDF and profile photo in `public/assets` with these filenames:

- `profile.png`
- `amit-kamble-resume.pdf`

Update links in `src/data/portfolio.ts` if you change filenames.

## Deployment (GitHub + Vercel)

Repository: https://github.com/AmitAK1/MyPortfolio

1. Push this project to the repository (the `portfolio-app` folder contents should be at the repo root):

	```
	git init
	git add .
	git commit -m "Initial portfolio"
	git branch -M main
	git remote add origin https://github.com/AmitAK1/MyPortfolio.git
	git push -u origin main
	```

2. Connect the repository to Vercel:
	- Go to https://vercel.com, import the `AmitAK1/MyPortfolio` repo, and follow the prompts.
	- Vercel will detect Next.js and use `npm run build` (you can override with `vercel.json`).

3. Optional: CI via GitHub Actions
	- A basic GitHub Actions workflow is included at `.github/workflows/ci.yml` that runs `npm ci` and `npm run build` on pushes and PRs.

4. After connecting, Vercel will automatically deploy on push to the selected branches. Use the Vercel dashboard to view deployment logs and set environment variables if needed.

Troubleshooting:
- Ensure you push the `public/assets` files (resume and profile image) to the repo so they're available in the deployment.
- If you see storage-related errors during development, open the app via `http://localhost:3000` and avoid loading via `file://` or sandboxed frames.

