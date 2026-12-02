import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    localPatterns: [{ pathname: "/**", search: "" }],
    remotePatterns: [
      new URL("https://iafnsgqojtyauzhohwje.supabase.co/storage/v1/object/public/works/**"),
      new URL("https://iafnsgqojtyauzhohwje.supabase.co/storage/v1/object/public/site-media/**"),
    ],
  },
  // Service page text is read from disk, including when a page is regenerated on the server.
  outputFileTracingIncludes: { "/works/*": ["./content/services/**/*"] },
  // The production build also answers on its *.vercel.app address. Send that to the real domain so
  // Google sees one copy of each page. Preview builds keep their own address for review.
  async redirects() {
    if (process.env.VERCEL_ENV !== "production") return [];
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        destination: "https://www.navinya1979.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
