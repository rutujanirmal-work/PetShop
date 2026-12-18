// Version 1, section 10: closing "contact" panel and the footer. Contact
// details come from SITE (Auto Appy's official ones); the footer always ends
// with "Demo website. Website by Auto Appy".
import { SECTION_IDS } from '../../common/constants/siteInfo'

export const CONTACT = {
  title: 'Got a question?',
  titleEm: 'Just WhatsApp us.',
  intro: 'Food advice, pet prices, grooming slots or a quick “is this in stock?”. A real person replies within minutes.',
  cta: 'Chat on WhatsApp',
  reply: 'Usually replies in 5 minutes',
}

// One group photo (dog, cat, rabbit, turtle and three birds) on a transparent
// background, sitting in the middle of the green panel's top edge.
export const PET_GROUP = {
  src: '/contact-v1/pet-group-800.webp',
  srcSet: '/contact-v1/pet-group-480.webp 480w, /contact-v1/pet-group-800.webp 800w, /contact-v1/pet-group-1200.webp 1200w',
  width: 800,
  height: 655,
}

export const FOOTER = {
  tagline: 'Everything they love, under one roof. Pets, food and care in Pune.',
  columns: [
    {
      title: 'Shop',
      links: [
        { label: 'Shop by pet', href: `#${SECTION_IDS.pets}` },
        { label: 'Meet our pets', href: `#${SECTION_IDS.meet}` },
        { label: 'Food finder', href: `#${SECTION_IDS.food}` },
        { label: 'Bestsellers', href: `#${SECTION_IDS.shop}` },
      ],
    },
    {
      title: 'Care',
      links: [
        { label: 'Grooming & vet', href: `#${SECTION_IDS.care}` },
        { label: 'Why trust us', href: `#${SECTION_IDS.trust}` },
        { label: 'Pet parent stories', href: `#${SECTION_IDS.stories}` },
        { label: 'Visit our store', href: `#${SECTION_IDS.visit}` },
      ],
    },
  ],
  address: ['Shop 4, Green Leaf Arcade', 'Baner Road, Pune 411045'],
  hours: 'Mon – Sat 9 am – 9 pm · Sun 10 am – 8 pm',
}
