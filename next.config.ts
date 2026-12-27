import type { NextConfig } from 'next';

const config: NextConfig = {
  // Posts are read from disk again when pages revalidate, so they must ship with the server bundle.
  outputFileTracingIncludes: { '/**': ['./content/blog/**'] },
  async redirects() {
    return [
      {
        source: '/experience/jelba-ma-vaccine-reminder-platform',
        destination: '/projects/jelba-vaccine-reminder-platform',
        permanent: true,
      },
      { source: '/projects/handyscript', destination: '/projects', permanent: true },
    ];
  },
};

export default config;
