import { SECTION_IDS } from '../../common/constants/siteInfo'

// Version 2, section 9: the footer. A navy block with a closing line, a
// cluster of tilted die-cut stickers, then link columns and the Auto Appy
// credit. The address is a DEMO address.
export const FOOTER = {
  title: 'Pune’s happy place',
  titleEm: 'for pets.',
  text: 'Pets, food, grooming and vet care under one roof. Message us any time and we’ll reply within minutes.',
  cta: 'Chat on WhatsApp',
  blurb: 'A complete pet store in Baner since 2009. Dogs, cats, birds, fish, turtles, rabbits and cattle feed.',
  address: ['Shop 4, Green Leaf Arcade', 'Baner Road, Baner', 'Pune 411045'],
  hours: ['Mon–Fri · 9 am – 9 pm', 'Sat · 9 am – 10 pm', 'Sun · 10 am – 8 pm'],
  demo: 'Demo website. Website by',
}

export const LINKS = [
  { label: 'Shop by category', href: `#${SECTION_IDS.shop}` },
  { label: 'Meet our pets', href: `#${SECTION_IDS.pets}` },
  { label: 'Food', href: `#${SECTION_IDS.food}` },
  { label: 'Care & services', href: `#${SECTION_IDS.care}` },
  { label: 'Why us', href: `#${SECTION_IDS.trust}` },
  { label: 'Stories', href: `#${SECTION_IDS.stories}` },
  { label: 'Visit & delivery', href: `#${SECTION_IDS.visit}` },
]

// Stickers: position in % of the sticker area, tilt in degrees.
export const STICKERS = [
  { text: 'Since 2009', shape: 'circle', bg: '#ffd86b', fg: '#14213d', x: 4, y: 6, rot: -12, size: 'lg' },
  { text: '4.9★ on Google', shape: 'pill', bg: '#f0531f', fg: '#ffffff', x: 40, y: 2, rot: 6 },
  { text: 'Same-day delivery', shape: 'tag', bg: '#ffffff', fg: '#14213d', x: 56, y: 34, rot: -5 },
  { text: 'Vet-checked pets', shape: 'pill', bg: '#d9f2e3', fg: '#14213d', x: 8, y: 62, rot: 4 },
  { text: 'paw', shape: 'circle', bg: '#ffd1dc', fg: '#f0531f', x: 44, y: 60, rot: 14, size: 'sm' },
  { text: '25,000+ happy pets', shape: 'tag', bg: '#dbe7ff', fg: '#14213d', x: 58, y: 74, rot: -8 },
]
