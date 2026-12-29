import type { NextConfig } from 'next';

const allowedDevOrigins: string[] = [];

if (process.env.NG_ALLOWED_HOSTS) {
  allowedDevOrigins.push(
    ...process.env.NG_ALLOWED_HOSTS.split(',')
      .map((host) => host.trim())
      .filter(Boolean)
  );
}

if (process.env.APP_URL) {
  try {
    const hostname = new URL(process.env.APP_URL).hostname;
    if (hostname && !allowedDevOrigins.includes(hostname)) {
      allowedDevOrigins.push(hostname);
    }
  } catch {
    // Ignore malformed APP_URL values
  }
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  transpilePackages: ['three'],
  allowedDevOrigins: allowedDevOrigins.length > 0 ? allowedDevOrigins : undefined,
};

export default nextConfig;
