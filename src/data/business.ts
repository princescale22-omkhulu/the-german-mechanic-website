export const BUSINESS_INFO = {
  name: 'The German Mechanic (Pty) Ltd',
  shortName: 'The German Mechanic',
  tagline: 'Where we fix your vehicle with perfection.',
  address: 'EXT 9481, 18 Sthembiso Street, Kwa-Guqa, eMalahleni, 1039',
  shortAddress: 'Kwa-Guqa, eMalahleni, 1039',
  phoneDisplay: '071 482 1608',
  phoneHref: 'tel:+27714821608',
  whatsappDisplay: '+27 71 482 1608',
  whatsappDigits: '27714821608',
  facebookUrl: 'https://www.facebook.com/100088737818627/',
  mapSearchQuery: '18 Sthembiso Street, Kwa-Guqa, eMalahleni, 1039, South Africa',
  mapFallbackQuery: 'Kwa-Guqa, eMalahleni, 1039, South Africa',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  price: string;
  unit: string;
  summary: string;
  details: string[];
  whatsappMessage: string;
  imageSrc: string;
  imageAlt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'diagnostics',
    number: '01',
    title: 'Vehicle Diagnostics & Service Reset',
    price: 'R450',
    unit: 'per car',
    summary:
      'Electronic fault code scanning and service indicator resets to accurately identify issues before any mechanical work begins.',
    details: [
      'Full OBD-II fault code reading and diagnostic interpretation',
      'Service interval and warning light reset',
      'Clear feedback on detected faults before repair decisions',
    ],
    whatsappMessage:
      'Hello The German Mechanic, I would like to book Vehicle Diagnostics & Service Reset (R450 per car).',
    imageSrc:
      '/assets/aistudio/WhatsApp_Image_2026-12-14_at_10.36.25_AM_a6f3a4a1.jpeg',
    imageAlt:
      'Vehicle dashboard instrument cluster displaying an electronic system fault warning for diagnostic inspection',
  },
  {
    id: 'mobile-callout',
    number: '02',
    title: 'Mobile Call-Out Service',
    price: 'R450',
    unit: 'within the local service area',
    summary:
      'Direct mobile dispatch to your home, workplace, or roadside location in Kwa-Guqa and surrounding eMalahleni areas.',
    details: [
      'Convenient on-location inspection without arranging a tow',
      'Covers Kwa-Guqa and surrounding areas in eMalahleni',
      'Direct coordination via phone or WhatsApp',
    ],
    whatsappMessage:
      'Hello The German Mechanic, I would like to book a Mobile Call-Out Service (R450 within the local service area).',
    imageSrc:
      '/assets/aistudio/WhatsApp_Image_2026-12-14_at_10.36.10_AM_6abe04bd.jpeg',
    imageAlt:
      'The German Mechanic mobile service vehicle on-site with diagnostic tools and floor jack',
  },
  {
    id: 'onsite-repairs',
    number: '03',
    title: 'On-Site Repairs',
    price: 'R400',
    unit: 'per hour',
    summary:
      'Practical maintenance and mechanical repairs carried out directly where your vehicle is located with straightforward hourly labour pricing.',
    details: [
      'Maintenance and mechanical repair work performed on-site',
      'Transparent hourly labour rate of R400 per hour',
      'Careful workmanship focused on keeping you moving safely',
    ],
    whatsappMessage:
      'Hello The German Mechanic, I would like to book On-Site Repairs (R400 per hour).',
    imageSrc:
      '/assets/aistudio/WhatsApp_Image_2026-12-14_at_10.35.47_AM_00aff25c.jpeg',
    imageAlt:
      'Mechanic carrying out on-site vehicle repairs on a residential street with full toolbox',
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Convenient Mobile Services',
    description:
      'We bring our tools and diagnostic equipment directly to your home, workplace, or breakdown location so you save time and avoid unnecessary towing.',
  },
  {
    number: '02',
    title: 'Professional Vehicle Diagnostics',
    description:
      'Dedicated fault scanning and service interval resets at R450 per car help pinpoint electrical and mechanical faults accurately.',
  },
  {
    number: '03',
    title: 'On-Site Repairs',
    description:
      'Reliable maintenance and repairs completed right where your vehicle stands, billed clearly at R400 per hour.',
  },
  {
    number: '04',
    title: 'Local Service in eMalahleni',
    description:
      'Based at EXT 9481, 18 Sthembiso Street, Kwa-Guqa, serving motorists throughout Kwa-Guqa and surrounding eMalahleni communities.',
  },
] as const;

export interface VideoShowcaseItem {
  id: string;
  title: string;
  caption: string;
  src: string;
}

export const WORK_VIDEOS: VideoShowcaseItem[] = [
  {
    id: 'roadside-callout',
    title: 'Roadside Mobile Call-Out',
    caption: 'On-location roadside inspection and repair with full mobile tooling.',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-14_at_10.38.31_AM__1__fc37ae4f.mp4',
  },
  {
    id: 'workshop-diagnostics',
    title: 'Engine & Workshop Work',
    caption: 'Cylinder head, camshaft, and engine bay servicing by our team.',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-14_at_10.38.31_AM_2f53b26c.mp4',
  },
  {
    id: 'engine-hoist',
    title: 'Engine Removal & Fitment',
    caption: 'Careful engine hoisting and mechanical replacement work.',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-14_at_10.38.32_AM__1__dcea35af.mp4',
  },
  {
    id: 'block-prep',
    title: 'Engine Block Preparation',
    caption: 'Detailed engine block cleaning and preparation on the bench.',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-14_at_10.38.32_AM_a052cb66.mp4',
  },
];

export const IMAGES = {
  logo: '/assets/aistudio/441532486_421894020778522_818366957688508017_n_c73cdcc9.jpg',
  hero: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_10.36.36_AM_9508854d.jpeg',
  about: '/assets/aistudio/WhatsApp_Image_2026-12-14_at_10.36.51_AM_088f9b0a.jpeg',
} as const;
