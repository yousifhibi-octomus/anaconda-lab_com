/**
 * @file site.config.js
 * @description Single source of truth for all site-wide data.
 * Update navigation, footer links, and social handles here — no HTML editing needed.
 */

const SiteConfig = Object.freeze({
  brand: {
    name: 'ANACONDA LABS',
    tagline: 'ARCHITECTURE / DESIGN / FABRICATION',
    homeUrl: '/',
  },

  nav: [
    { label: 'Projects', href: '/projects' },
    { label: 'About',    href: '/about'    },
    { label: 'Courses',  href: '/courses'  },
    { label: 'News',     href: '/news'     },
    { label: 'Products', href: '/products' },
    { label: 'Contact',  href: '/contact'  },
  ],

  footer: {
    headline: "Let's evolve the <span class=\"accent-text\">future of space</span> together.",
    navigationLinks: [
      { label: 'Projects', href: '/projects' },
      { label: 'About',    href: '/about'    },
      { label: 'News',     href: '/news'     },
      { label: 'Products', href: '/products' },
    ],
    contact: {
      email: 'london@anaconda.com',
      address: '128 City Road, London',
    },
    copyright: 'ANACONDA LABS',
    privacyHref: '#',
  },

  socials: [
    {
      name: 'Facebook',
      href: '#',
      svgPath: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
    },
    {
      name: 'Instagram',
      href: '#',
      svgContent: `<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
                   <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                   <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>`,
    },
    {
      name: 'LinkedIn',
      href: '#',
      svgContent: `<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                   <rect width="4" height="12" x="2" y="9"/>
                   <circle cx="4" cy="4" r="2"/>`,
    },
  ],
});
