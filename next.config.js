/** @type {import('next').NextConfig} */
const nextConfig = {
  // Ignore TypeScript errors in build to handle deprecated files
  typescript: {
    ignoreBuildErrors: true,
  },
  compress: true,
  swcMinify: true,
  poweredByHeader: false,
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ['lucide-react', 'date-fns', 'embla-carousel-react'],
  },
  // PostHog reverse proxy: analytics go through /ingest on our own domain so
  // ad blockers do not drop them.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    const eu = process.env.NEXT_PUBLIC_POSTHOG_REGION === 'EU'
    return [
      { source: '/ingest/static/:path*', destination: `https://${eu ? 'eu' : 'us'}-assets.i.posthog.com/static/:path*` },
      { source: '/ingest/:path*', destination: `https://${eu ? 'eu' : 'us'}.i.posthog.com/:path*` },
    ]
  },
  async redirects() {
    return [
      {
        // Temporary: this short link points at whichever year is current.
        source: '/breakfast-club',
        destination: '/events/the-breakfast-club-new-years-day-2027-2027-01-01',
        permanent: false,
      },
    ]
  },
  async headers() {
    return [
      {
        // Fonts, images, and video in /public never change without a rename —
        // cache immutably for a year so repeat visits skip the network entirely.
        source: '/:prefix(fonts|images|video)/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/:file(shameless-logo.png|brand-hero.jpg)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ]
  },
  images: {
    // WebP only — AVIF encoding is 10–20x slower on first hit and
    // caused noticeably long image load times on cold cache.
    formats: ['image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days at the Image Optimization layer
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'd85f1bb68ad7da530dccaef0eccc5e0b.r2.cloudflarestorage.com', // Cloudflare R2
      },
      {
        protocol: 'https',
        hostname: 'pub-d0e8a25adf7347f4aa8120dcaed15ac1.r2.dev',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com', // Unsplash (dev placeholders)
      },
      {
        protocol: 'https',
        hostname: 'simplyshameless.com', // Original site images
      },
      {
        protocol: 'https',
        hostname: '*.sndcdn.com', // SoundCloud CDN avatars
      },
      {
        protocol: 'https',
        hostname: '*.cdninstagram.com', // Instagram CDN (fallbacks)
      },
      {
        protocol: 'https',
        hostname: '*.fbcdn.net', // Facebook/Instagram CDN fallbacks
      },
      {
        protocol: 'https',
        hostname: 'ra.co', // Resident Advisor
      },
      {
        protocol: 'https',
        hostname: 'www.hammarica.com', // Legacy press images
      },
      {
        protocol: 'https',
        hostname: '*.evbuc.com', // Eventbrite event images
      },
    ],
  },
};

module.exports = nextConfig;
