/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ['local-origin.dev', '*.local-origin.dev', '172.20.10.4'], 
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
}

module.exports = nextConfig
