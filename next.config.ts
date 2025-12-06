import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
};

const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' https://js.stripe.com;
  connect-src 'self' https://api.stripe.com https://cdn-api.jetadmin.app;
  img-src 'self' data: https://*.stripe.com https://cdn-api.jetadmin.app;
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://*.stripe.com;
  font-src 'self' https://fonts.gstatic.com https://*.stripe.com;
  frame-src https://js.stripe.com https://hooks.stripe.com;
`;

module.exports = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: ContentSecurityPolicy.replace(/\n/g, "") },
        ],
      },
    ];
  },
};


export default nextConfig;
