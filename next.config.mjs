/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "credoetalent.com",
          },
        ],
        destination: "https://www.credoetalent.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
