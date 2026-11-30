import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets you open the dev server from your phone on the same Wi-Fi (development only).
  allowedDevOrigins: ['192.168.1.9'],
};

export default nextConfig;
