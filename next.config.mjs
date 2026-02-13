/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: process.env.NEXT_PUBLIC_MEDIA_HOST || 'localhost',
        port: '8000',
        pathname: '/storage/**'
      }
    ]
  }
};

export default nextConfig;
