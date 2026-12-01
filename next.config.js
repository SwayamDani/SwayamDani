/** @type {import('next').NextConfig} */
const BLOGS_ORIGIN = 'https://blogs.swayamdani.com';

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
  turbopack: {
    rules: {
      '*.{glsl,vs,fs,vert,frag}': {
        loaders: ['raw-loader'],
        as: '*.js',
      },
    },
  },

  async redirects() {
    return [
      // Phase-2 bridge: portfolio /blog → blogs.swayamdani.com (separate app)
      {
        source: '/blog',
        destination: BLOGS_ORIGIN,
        permanent: false,
      },
      {
        source: '/blog/:slug*',
        destination: `${BLOGS_ORIGIN}/:slug*`,
        permanent: false,
      },
      {
        source: '/li/blog1',
        destination: `${BLOGS_ORIGIN}/why-every-cs-student-should-build-a-personal-website?utm_source=linkedin&utm_medium=social&utm_campaign=blog_share`,
        permanent: false,
      },
      {
        source: '/li/blog2',
        destination: `${BLOGS_ORIGIN}/behind-the-scenes-creating-a-password-security-assessment-tool?utm_source=linkedin&utm_medium=social&utm_campaign=blog_share`,
        permanent: false,
      },
      {
        source: '/ig/blog1',
        destination: `${BLOGS_ORIGIN}/why-every-cs-student-should-build-a-personal-website?utm_source=instagram&utm_medium=social&utm_campaign=blog_share`,
        permanent: false,
      },
      {
        source: '/ig/blog2',
        destination: `${BLOGS_ORIGIN}/behind-the-scenes-creating-a-password-security-assessment-tool?utm_source=instagram&utm_medium=social&utm_campaign=blog_share`,
        permanent: false,
      },
      {
        source: '/x/blog1',
        destination: `${BLOGS_ORIGIN}/why-every-cs-student-should-build-a-personal-website?utm_source=x&utm_medium=social&utm_campaign=blog_share`,
        permanent: false,
      },
      {
        source: '/x/blog2',
        destination: `${BLOGS_ORIGIN}/behind-the-scenes-creating-a-password-security-assessment-tool?utm_source=x&utm_medium=social&utm_campaign=blog_share`,
        permanent: false,
      },
      {
        source: '/li/blog',
        destination: `${BLOGS_ORIGIN}?utm_source=linkedin&utm_medium=social&utm_campaign=blog_share`,
        permanent: false,
      },
      {
        source: '/ig/blog',
        destination: `${BLOGS_ORIGIN}?utm_source=instagram&utm_medium=social&utm_campaign=blog_share`,
        permanent: false,
      },
      {
        source: '/x/blog',
        destination: `${BLOGS_ORIGIN}?utm_source=x&utm_medium=social&utm_campaign=blog_share`,
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
