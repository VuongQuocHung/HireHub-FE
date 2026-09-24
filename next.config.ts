import type { NextConfig } from "next";

// Địa chỉ thật của backend. Biến này chỉ được Next.js sử dụng ở phía server,
// vì vậy trình duyệt sẽ không biết hoặc gọi trực tiếp tới domain Render.
const apiInternalUrl = (
  process.env.API_INTERNAL_URL || "http://localhost:4000"
).replace(/\/$/, "");

const nextConfig: NextConfig = {
  reactStrictMode: false,

  async rewrites() {
    return [
      {
        // Trình duyệt gọi /api/user/login, /api/auth/check,... trên domain frontend.
        source: "/api/:path*",

        // Next.js chuyển tiếp request tới backend thật.
        destination: `${apiInternalUrl}/:path*`,
      },
    ];
  },
};

export default nextConfig;
