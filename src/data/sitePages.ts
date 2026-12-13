export const SITE_URL = 'https://upgreatworld.com';

export interface SitePage {
  slug: string;
  href: string;
  label: string;
  description: string;
  category: 'Core' | 'ATL' | 'BTL' | 'Merchandising' | 'TTL' | 'Explore' | 'Resources' | 'Company';
  priority: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
}

export const SITE_PAGES: SitePage[] = [
  {
    slug: 'index',
    href: '/',
    label: 'Home',
    description: 'Integrated ATL, BTL and TTL marketing agency across 20+ Indian cities.',
    category: 'Core',
    priority: '1.0',
    changefreq: 'daily',
  },
  {
    slug: 'services',
    href: '/services',
    label: 'All 15 Solutions',
    description: 'Overview of all ATL, BTL, merchandising and integrated TTL solutions.',
    category: 'Core',
    priority: '0.9',
    changefreq: 'weekly',
  },
  {
    slug: 'tv-radio-advertising',
    href: '/tv-radio-advertising',
    label: 'TV & Radio',
    description: 'National and regional TV, FM radio and cinema advertising.',
    category: 'ATL',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'print-advertising',
    href: '/print-advertising',
    label: 'Print Media',
    description: 'Newspaper ads, jackets, inserts and pincode-level distribution.',
    category: 'ATL',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'outdoor-advertising',
    href: '/outdoor-advertising',
    label: 'Outdoor Advertising',
    description: 'Hoardings, unipoles and gantries mapped to buyer routes.',
    category: 'ATL',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'digital-ooh',
    href: '/digital-ooh',
    label: 'Digital OOH',
    description: 'Programmatic and slot-based DOOH screens across urban hubs.',
    category: 'ATL',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'transit-advertising',
    href: '/transit-advertising',
    label: 'Transit Media',
    description: 'Bus, metro, cab, auto and airport transit branding by route.',
    category: 'ATL',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'btl-marketing',
    href: '/btl-marketing',
    label: 'BTL & Activations',
    description: 'On-ground activations, roadshows and sampling with trained promoters.',
    category: 'BTL',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'hyperlocal-marketing',
    href: '/hyperlocal-marketing',
    label: 'RWA & Society',
    description: 'Gated society stalls, lift and gate branding across residential clusters.',
    category: 'BTL',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'mall-multiplex-advertising',
    href: '/mall-multiplex-advertising',
    label: 'Mall & Multiplex',
    description: 'Mall kiosks, atrium setups and cinema multiplex branding.',
    category: 'BTL',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'event-exhibition',
    href: '/event-exhibition',
    label: 'Events & Exhibitions',
    description: 'Trade show booths, conferences and brand launch events.',
    category: 'BTL',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'retail-branding',
    href: '/retail-branding',
    label: 'Retail & Merchandising',
    description: 'Visual merchandising, planograms and recurring store audits.',
    category: 'Merchandising',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'branding-production',
    href: '/branding-production',
    label: 'POSM & Fabrication',
    description: 'In-house fabrication of displays, signage, kiosks and POSM.',
    category: 'Merchandising',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'corporate-office-branding',
    href: '/corporate-office-branding',
    label: 'Corporate Signage',
    description: 'Office interior graphics, wayfinding and architectural signage.',
    category: 'Merchandising',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'media-planning',
    href: '/media-planning',
    label: 'Media Planning',
    description: 'Integrated TTL campaign planning with 1-business-day media plans.',
    category: 'TTL',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'experiential-marketing',
    href: '/experiential-marketing',
    label: 'Experiential Branding',
    description: 'Interactive brand experiences designed for participation and shareability.',
    category: 'TTL',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'political-advertising',
    href: '/political-advertising',
    label: 'Political Campaigns',
    description: 'Constituency branding, LED raths and booth-level campaign execution.',
    category: 'TTL',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'industries',
    href: '/industries',
    label: 'Industries',
    description: 'Sector playbooks for FMCG, pharma, real estate, BFSI, auto and retail.',
    category: 'Explore',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'work',
    href: '/work',
    label: 'Work & Proof',
    description: 'Delivered campaigns with geo-tagged photo proof and outcomes.',
    category: 'Explore',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'cities',
    href: '/cities',
    label: 'Cities & Inventory',
    description: 'On-ground teams and media inventory across 20+ Indian cities.',
    category: 'Explore',
    priority: '0.8',
    changefreq: 'weekly',
  },
  {
    slug: 'atl-btl-ttl-guide',
    href: '/atl-btl-ttl-guide',
    label: 'ATL vs BTL vs TTL Guide',
    description: 'Practical comparison and budget-split guide for Indian marketers.',
    category: 'Resources',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    slug: 'glossary',
    href: '/glossary',
    label: 'Marketing Glossary',
    description: 'A-Z definitions of ATL, BTL, OOH and merchandising terms.',
    category: 'Resources',
    priority: '0.7',
    changefreq: 'monthly',
  },
  {
    slug: 'about',
    href: '/about',
    label: 'About Us',
    description: 'Our Gurugram and Mumbai teams, leadership and proof-first model.',
    category: 'Company',
    priority: '0.8',
    changefreq: 'monthly',
  },
  {
    slug: 'build-my-campaign',
    href: '/build-my-campaign',
    label: 'Build My Campaign',
    description: 'Interactive brief builder for a free media plan in one business day.',
    category: 'Company',
    priority: '0.9',
    changefreq: 'monthly',
  },
  {
    slug: 'contact',
    href: '/contact',
    label: 'Contact',
    description: 'Reach our Gurugram HQ and Mumbai office by phone, WhatsApp or brief.',
    category: 'Company',
    priority: '0.8',
    changefreq: 'monthly',
  },
];

export const PAGE_GROUPS: Array<{
  title: string;
  subtitle: string;
  categories: SitePage['category'][];
}> = [
  {
    title: 'Core & Overview',
    subtitle: 'Starting points and full capability index',
    categories: ['Core'],
  },
  {
    title: 'ATL (Mass Reach)',
    subtitle: 'Broadcast, print, outdoor, DOOH and transit',
    categories: ['ATL'],
  },
  {
    title: 'BTL (Activations & Ground)',
    subtitle: 'Societies, malls, events and direct engagement',
    categories: ['BTL'],
  },
  {
    title: 'Merchandising & Fabrication',
    subtitle: 'In-store execution, POSM and corporate signage',
    categories: ['Merchandising'],
  },
  {
    title: 'TTL & Strategy',
    subtitle: 'Integrated planning, experiential and political',
    categories: ['TTL'],
  },
  {
    title: 'Work, Industries & Network',
    subtitle: 'Proof, sectors and city coverage',
    categories: ['Explore'],
  },
  {
    title: 'Guides & Glossary',
    subtitle: 'Playbooks and terminology',
    categories: ['Resources'],
  },
  {
    title: 'Company & Campaign Brief',
    subtitle: 'About our team, brief builder and offices',
    categories: ['Company'],
  },
];

export function getPagesByCategories(categories: SitePage['category'][]): SitePage[] {
  return SITE_PAGES.filter((page) => categories.includes(page.category));
}
