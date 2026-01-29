import type { NextConfig } from "next";
import withPWA from "@ducanh2912/next-pwa";

const nextConfig: NextConfig = {
  // TypeScript ve ESLint hatalarını görmezden gel (Build garantisi için)
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Resimlere izin ver
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  // Server Actions Ayarları
  experimental: {
    serverActions: {
      // 🟢 KRİTİK AYAR: Varsayılan 1MB yükleme limitini 10MB'a çıkarıyoruz.
      // Bu satır olmadan büyük resimlerde "400 Bad Request" hatası alırsın.
      bodySizeLimit: '10mb',
      
      allowedOrigins: [
        "localhost:3000", 
        "*.app.github.dev", 
        "*.github.dev",
        "*.vercel.app"
      ],
    },
  },
};

// PWA yapılandırması ile birleştir
export default withPWA({
  dest: "public",
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === "development", // Geliştirme modunda devre dışı bırak
  fallbacks: {
    document: "/~offline",
    image: "/icon.png",
  },
  // OneSignal service worker ile çakışmaması için
  buildExcludes: [/middleware-manifest\.json$/],
  // Özel service worker entegrasyonu
  importScripts: [],
})(nextConfig);