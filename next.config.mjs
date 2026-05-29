/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(process.env.VERCEL ? {} : { distDir: process.env.NEXT_DIST_DIR || ".roots-wings-next" })
};

export default nextConfig;
