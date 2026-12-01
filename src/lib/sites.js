/** Ecosystem properties linked from the portfolio hub. */
export const SITES = {
  portfolio: {
    id: 'portfolio',
    label: 'Portfolio',
    host: 'swayamdani.com',
    url: 'https://swayamdani.com',
    blurb: 'Hub — work, case studies, resume.',
  },
  tutorials: {
    id: 'tutorials',
    label: 'Tutorials',
    host: 'tutorials.swayamdani.com',
    url: 'https://tutorials.swayamdani.com',
    blurb: 'Interactive C++ studio — fundamentals to DSA.',
  },
  blogs: {
    id: 'blogs',
    label: 'Blogs',
    host: 'blogs.swayamdani.com',
    url: 'https://blogs.swayamdani.com',
    blurb: 'Long-form writing on systems, AI, and craft.',
    comingSoon: true,
  },
  unirideshare: {
    id: 'unirideshare',
    label: 'UniRideShare',
    host: 'unirideshare.swayamdani.com',
    url: 'https://unirideshare.swayamdani.com',
    blurb: 'Campus rideshare product.',
  },
  passwordmanager: {
    id: 'passwordmanager',
    label: 'Password Manager',
    host: 'passwordmanager.swayamdani.com',
    url: 'https://passwordmanager.swayamdani.com',
    blurb: 'Password strength & breach assessment.',
  },
  swarm: {
    id: 'swarm',
    label: 'Swarm',
    host: 'swarm.swayamdani.com',
    url: 'https://swarm.swayamdani.com',
    blurb: 'Private federated AI mesh.',
  },
};

export const ECOSYSTEM_NODES = [
  SITES.tutorials,
  SITES.blogs,
  SITES.swarm,
  SITES.passwordmanager,
  SITES.unirideshare,
];
