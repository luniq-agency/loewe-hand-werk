import type { NextConfig } from "next";

const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' https://js.stripe.com;
  connect-src 'self' https://api.stripe.com https://cdn-api.jetadmin.app https://*.supabase.co wss://*.supabase.co;
  img-src 'self' data: https://*.stripe.com https://cdn-api.jetadmin.app https://tile.openstreetmap.org;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://*.stripe.com;
  font-src 'self' https://fonts.gstatic.com https://*.stripe.com;
  frame-src https://js.stripe.com https://hooks.stripe.com;
  frame-ancestors 'self';
  base-uri 'self';
  form-action 'self';
  object-src 'none';
`;

const nextConfig: NextConfig = {
  reactStrictMode: true,

  // Bilder über next/image automatisch als AVIF/WebP in passender Größe ausliefern
  images: {
    formats: ["image/avif", "image/webp"],
  },

  experimental: {
    // CSS direkt ins HTML schreiben – vermeidet render-blockierende CSS-Anfragen (PageSpeed)
    inlineCss: true,
  },

  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: ContentSecurityPolicy.replace(/\s{2,}/g, " ").trim() },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
