// Vercel sets VERCEL_PROJECT_PRODUCTION_URL (no protocol) on every deployment.
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE_URL = (
  process.env.NEXT_PUBLIC_WEBSITE_URL ||
  (vercelUrl ? `https://${vercelUrl}` : 'http://localhost:3000')
).replace(/\/+$/, '');

export const REPO_URL = 'https://github.com/stephendo-dev/portfolio-stephen';
