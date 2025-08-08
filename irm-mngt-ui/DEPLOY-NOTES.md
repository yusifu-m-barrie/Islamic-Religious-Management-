# Frontend (Next.js on Netlify)

## Environment
Create `NEXT_PUBLIC_API_URL` in Netlify → Site settings → Environment variables.
Value should be your backend URL, e.g. https://irm-mngt-system.onrender.com

## Netlify build
- `netlify.toml` is included.
- We added `@netlify/plugin-nextjs` to devDependencies.
- Build command: `npm ci && npm run build`
- Publish directory: `.next`

## API usage
We replaced hard-coded localhost URLs with `process.env.NEXT_PUBLIC_API_URL` template strings.
You can verify connectivity at `/api-status` once deployed.
