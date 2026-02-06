import type { NextConfig } from "next";

const nextConfig: NextConfig = {
images: {
    // Matikan optimasi gambar untuk menghindari error "Private IP" di localhost
    unoptimized: true, 
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '5000',
        pathname: '/**',
      },
      {
        protocol: 'http',
        hostname: '127.0.0.1',
        port: '5000',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
