import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  reactStrictMode: false,
  images: {
    remotePatterns: [
      new URL('https://media.dodostatic.net/image/**'),
      new URL('https://cdn.dodostatic.net/**'),
    ],
  },
};

export default nextConfig;
