/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Emit a self-contained server bundle (.next/standalone) for a lean
  // Docker image on Coolify.
  output: "standalone",
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.vapi.ai" },
      { protocol: "https", hostname: "**.supabase.co" },
    ],
  },
};

module.exports = nextConfig;
