import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Laravel local disk URLs use http://127.0.0.1:8000/storage. Next's image
    // optimizer refuses private IPs unless this is set, which left listing
    // photos broken in the browser even when the API URLs were correct.
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/storage/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/storage/**",
      },
    ],
  },
};

export default nextConfig;
