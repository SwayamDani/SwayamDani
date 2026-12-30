/** Ecosystem properties linked from the portfolio hub. */
export const SITES = {
  portfolio: {
    id: 'portfolio',
    label: 'Portfolio',
    host: 'swayamdani.com',
    url: 'https://swayamdani.com',
    blurb: 'Work, case studies and resume.',
  },
  tutorials: {
    id: 'tutorials',
    label: 'Tutorials',
    host: 'tutorials.swayamdani.com',
    url: 'https://tutorials.swayamdani.com',
    blurb: 'Interactive C++ lessons, from basics to data structures.',
  },
  unirideshare: {
    id: 'unirideshare',
    label: 'UniRideShare',
    host: 'unirideshare.swayamdani.com',
    url: 'https://unirideshare.swayamdani.com',
    blurb: 'Ride sharing for one campus.',
  },
  passwordmanager: {
    id: 'passwordmanager',
    label: 'Password Manager',
    host: 'passwordmanager.swayamdani.com',
    url: 'https://passwordmanager.swayamdani.com',
    blurb: 'Password strength and breach checks.',
  },
  tidani: {
    id: 'tidani',
    label: 'TiDani',
    host: 'tidani.tech',
    url: 'https://tidani.tech',
    blurb: 'Ask questions across your team’s files.',
  },
};

export const ECOSYSTEM_NODES = [
  SITES.tutorials,
  SITES.tidani,
  SITES.passwordmanager,
  SITES.unirideshare,
];
