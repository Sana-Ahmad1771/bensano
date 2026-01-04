/** @type {import('next').NextConfig} */
import data from "./r1.js"
const nextConfig = {
  images: {
    loader: 'default',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'admin.bensano.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
    NEXT_PUBLIC_STRAPI_READ_TOKEN: process.env.NEXT_PUBLIC_STRAPI_READ_TOKEN,
    NEXT_PUBLIC_STRAPI_WRITE_TOKEN: process.env.NEXT_PUBLIC_STRAPI_WRITE_TOKEN,
  },
   async redirects() {
    return data;
  },
};

export default nextConfig;