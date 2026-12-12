import type { NextConfig } from 'next';
import { withSerwist } from '@serwist/turbopack';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Parallel dev servers (one per work stream) use their own build folder: NEXT_DIST_DIR=.next-a
  distDir: process.env.NEXT_DIST_DIR || '.next',
};

export default withSerwist(nextConfig);
