import type { NextConfig } from 'next';

// In development Velite runs beside Next.js and rebuilds on every change of
// src/content. For a build, the `build` script runs it first, to completion.
if (process.argv.includes('dev') && !process.env.VELITE_STARTED) {
  process.env.VELITE_STARTED = '1';
  import('velite').then((m) => m.build({ watch: true, clean: false }));
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/about',
        destination: '/about/personal.ts',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
