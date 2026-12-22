/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['192.168.101.13'],
  agentRules: false,
   experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
