// The address of the live site. Set NEXT_PUBLIC_WEBSITE_URL to use a custom domain once its DNS works.
// Vercel's own production domain setting is not used: it can name a domain that does not resolve.
const PRODUCTION_URL = 'https://portfolio-stephen-cyan.vercel.app';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_WEBSITE_URL ||
  (process.env.VERCEL ? PRODUCTION_URL : 'http://localhost:3000')
).replace(/\/+$/, '');

export const REPO_URL = 'https://github.com/stephendo-dev/portfolio-stephen';
