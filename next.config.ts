import type { NextConfig } from "next";

// Server code reads CALENDAR_ID and ADMIN_PASSWORD from process.env at run time
// (Vercel project env vars, or Worker vars/secrets on Cloudflare). They used to be
// copied in at build time by next.config.js; that file is gone so the secret is no
// longer baked into build output.
const nextConfig: NextConfig = {};

export default nextConfig;
