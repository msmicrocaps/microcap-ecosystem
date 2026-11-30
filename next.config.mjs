import path from 'path';
import { fileURLToPath } from 'url';
const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  // Preserve Astro-era public asset URLs and plain <img> usage.
  images: {
    unoptimized: true
  },
  webpack(config) {
    config.resolve.alias['@/lib'] = path.resolve(__dirname, 'lib');
    return config;
  }
};

export default nextConfig;
