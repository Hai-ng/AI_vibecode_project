import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ảnh sản phẩm tải lên qua Server Action, giới hạn 5 MB (xem src/lib/upload.ts)
  experimental: { serverActions: { bodySizeLimit: "6mb" } },
  poweredByHeader: false,
};

export default nextConfig;
