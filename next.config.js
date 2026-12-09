/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/en', destination: '/', permanent: true },
      ...['about', 'approach', 'contact', 'services', 'work'].map((page) => ({
        source: `/${page}`, destination: `/en/${page}`, permanent: true,
      })),
    ];
  },
  experimental: {
    cpus: 1,
    webpackBuildWorker: false,
  },
};

module.exports = nextConfig;
