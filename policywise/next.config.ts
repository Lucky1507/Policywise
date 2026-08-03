import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack: (config, options) => {
    // Add worklet loader rule
    config.module.rules.push({
      test: /\.worklet\.js$/,
      use: { loader: 'worker-loader' }
    });

    // Important: return the modified config
    return config;
  },
  // Your other Next.js config options here...
};

export default nextConfig;