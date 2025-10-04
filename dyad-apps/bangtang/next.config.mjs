/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Allow images from any HTTPS hostname
        port: '',
        pathname: '/**',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            // Relaxed CSP for debugging: allows resources from 'self' and any other domain ('*')
            // 'unsafe-inline' and 'unsafe-eval' are included for scripts and styles for maximum compatibility during debugging.
            // Added 'data:' to font-src to allow inline fonts.
            value: `default-src 'self' 'unsafe-inline' 'unsafe-eval' data: *; script-src 'self' 'unsafe-inline' 'unsafe-eval' *; style-src 'self' 'unsafe-inline' *; img-src 'self' data: *; font-src 'self' data: *; connect-src 'self' *;`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;