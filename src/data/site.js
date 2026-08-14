// Global site settings — change once, updates everywhere.
export const site = {
  name: 'Pro Flame',
  nameLine2: 'GAS SERVICES',
  tagline: "WARM YOU'RE",
  phone: import.meta.env.VITE_PHONE || '07833722922',
  phoneDisplay: '07833 722922',
  email: import.meta.env.VITE_EMAIL || 'info@proflamegas.co.uk',
  gasSafeReg: '123456',
  hours: '24/7 Emergency Service',
};

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services', dropdown: true },
  { label: 'About Us', to: '/about' },
  { label: 'Our Work', to: '/our-work' },
  { label: 'Areas We Cover', to: '/areas' },
  { label: 'Contact', to: '/contact' },
];

export const features = [
  { icon: 'fa-solid fa-clock', label: '24/7 Emergency Service' },
  { icon: 'fa-solid fa-certificate', label: 'Gas Safe Registered' },
  { icon: 'fa-solid fa-bolt', label: 'Fast Response' },
  { icon: 'fa-solid fa-tags', label: 'Upfront Pricing' },
  { icon: 'fa-solid fa-user-gear', label: 'Plumbing & Gas Experts' },
];

export const infoStrip = [
  { icon: 'fa-solid fa-stopwatch', value: '1 Hr', label: 'FASTEST RESPONSE' },
  { icon: 'fa-solid fa-location-dot', value: 'SW', label: 'SOUTH WEST COVERAGE' },
  { icon: 'fa-solid fa-fire', value: 'Oil / LPG', label: '& MAINS GAS' },
  { icon: 'fa-solid fa-road', value: 'M4 / M5', label: 'FILTON HQ ON THE INTERCHANGE' },
];

export const stats = [
  { icon: 'fa-solid fa-screwdriver-wrench', count: 1000, suffix: '+', label: 'Jobs Completed' },
  { icon: 'fa-solid fa-thumbs-up', count: 98, suffix: '%', label: 'First-Time Fix' },
  { icon: 'fa-solid fa-shield', count: 1, suffix: 'Yr', label: 'Warranty On All Work' },
  { icon: 'fa-solid fa-fire-flame-curved', count: 25, suffix: 'Yrs', label: 'Plumbing Experience' },
];

export const brands = [
  { icon: 'fa-solid fa-fire', name: 'WORCESTER' },
  { icon: 'fa-solid fa-check-double', name: 'VAILLANT' },
  { name: 'Glow·worm' },
  { name: 'BAXI' },
  { icon: 'fa-solid fa-circle-half-stroke', name: 'IDEAL' },
];
