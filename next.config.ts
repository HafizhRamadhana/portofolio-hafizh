import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Izinkan akses dev dari HP via jaringan Wi-Fi lokal
  allowedDevOrigins: [
    "192.168.1.182:3000",
    "192.168.1.182",
    "192.168.4.10:3000",
    "192.168.4.10",
    "localhost:3000",
    "localhost",
  ],
};

export default nextConfig;
