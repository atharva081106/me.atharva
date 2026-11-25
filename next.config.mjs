/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  reactStrictMode: false, // Prevents duplicate canvas mount in dev
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
