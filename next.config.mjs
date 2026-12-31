/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // @node-rs/argon2 ships a native (Rust) binary — keep it out of the
    // webpack bundle so the serverless route handlers can load it.
    serverComponentsExternalPackages: ['@node-rs/argon2'],
  },
};

export default nextConfig;