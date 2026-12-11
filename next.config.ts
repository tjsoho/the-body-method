import type { NextConfig } from "next";

// Use your Supabase project for storage/media (must match NEXT_PUBLIC_SUPABASE_URL in .env)
const supabaseHost =
  process.env.NEXT_PUBLIC_SUPABASE_URL != null
    ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
    : "bzswpetvdwzvznhvtote.supabase.co";

/* Uploaded photos and films are served through /media on this domain
   rather than straight off Supabase, so the CDN in front of the site
   holds them and the bucket is asked for each file about once per
   region instead of once per visitor. Matters most for the hero films,
   which are a few MB every time they are fetched. */
const MEDIA_ORIGIN = `https://${supabaseHost}`;

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.shopify.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: supabaseHost,
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "cdn.imagin.studio",
        port: "",
        pathname: "/**",
      },
    ],
  },

  async rewrites() {
    return [
      {
        source: "/media/:path*",
        destination: `${MEDIA_ORIGIN}/storage/v1/object/public/site-images/:path*`,
      },
    ];
  },

  async headers() {
    return [
      {
        // The object name carries an upload timestamp, so a given URL
        // never points at different bytes later. Safe to cache hard.
        source: "/media/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
