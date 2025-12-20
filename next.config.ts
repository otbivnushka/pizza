import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  reactStrictMode: false,
  images: {
    remotePatterns: [new URL('https://media.dodostatic.net/image/**')],
  },
};

export default nextConfig;
