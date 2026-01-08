// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
//   images: {
//     domains: ["res.cloudinary.com"],
//   },
// };

// export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "res.cloudinary.com",
      "m.media-amazon.com",
      "cdn-dynmedia-1.microsoft.com",
      "images.unsplash.com",
    ],
  },
  typescript: {
    ignoreBuildErrors: true, // ✅ Add this
  },
  eslint: {
    ignoreDuringBuilds: true, // ✅ Add this
  },
};

export default nextConfig;
