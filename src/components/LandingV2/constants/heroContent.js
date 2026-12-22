import { SECTION_IDS } from '../../common/constants/siteInfo'

// Version 2 hero: one full-width, full-height red-orange block with the navbar inside, a bold
// uppercase headline, a golden retriever in the middle and a white
// "what we do" card on the right.

export const NAV_LINKS = [
  { label: 'Pets', href: `#${SECTION_IDS.pets}` },
  { label: 'Food', href: `#${SECTION_IDS.food}` },
  { label: 'Shop', href: `#${SECTION_IDS.shop}` },
  { label: 'Care', href: `#${SECTION_IDS.care}` },
  { label: 'Stories', href: `#${SECTION_IDS.stories}` },
]

export const HERO = {
  kicker: 'Pune’s complete pet store · Since 2009',
  title: 'Complete',
  titleEm: 'pet store',
  text: 'Healthy pets, honest food, toys, grooming and vet care for dogs, cats, birds, fish, turtles and rabbits. Cattle feed too.',
  cta: 'Chat on WhatsApp',
  secondary: 'Explore the store',
  proof: { value: '25,000+', label: 'happy pets · 4.9★ on Google' },
  dog: {
    src: '/hero-v2/golden-800.webp',
    srcSet: '/hero-v2/golden-480.webp 480w, /hero-v2/golden-800.webp 800w',
    width: 800,
    height: 973,
    alt: 'A happy golden retriever wearing a red bandana',
  },
}

// Small pet circles next to the social proof (subject photos on white).
export const PROOF_PETS = [
  '/breeds-v1/persian-360.webp',
  '/breeds-v1/budgie-360.webp',
  '/breeds-v1/holland-lop-360.webp',
  '/breeds-v1/goldfish-360.webp',
]

export const SERVICES = {
  title: 'Everything under one roof',
  items: [
    { icon: 'paw', label: 'Pets & breeds', note: 'Vet-checked, health record', href: `#${SECTION_IDS.meet}` },
    { icon: 'bowl', label: 'Food & treats', note: 'Fresh stock, every brand', href: `#${SECTION_IDS.food}` },
    { icon: 'scissors', label: 'Grooming & spa', note: 'Bath, trim, nails', href: `#${SECTION_IDS.care}` },
    { icon: 'cross', label: 'Vet & boarding', note: 'Clinic inside the store', href: `#${SECTION_IDS.care}` },
  ],
}
