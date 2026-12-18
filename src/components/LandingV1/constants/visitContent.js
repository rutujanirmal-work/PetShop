// Version 1, section 9: "Visit store / delivery". A photo of the shop front
// beside the address, a week of opening hours (today highlighted) and a
// delivery strip. The street address is a DEMO address; "Get directions"
// opens Auto Appy's own location (SITE.mapHref).

export const VISIT = {
  kicker: 'Visit our store',
  title: 'Come say hi to',
  titleEm: 'the team.',
  intro: 'Walk in, let your pet sniff around and pick their favourites. Pets on a leash are always welcome.',
  address: ['Shop 4, Green Leaf Arcade', 'Baner Road, Baner', 'Pune 411045'],
  landmark: 'Opposite Orchid School',
  parking: 'Free parking in front',
  photo: {
    src: '/visit-v1/store-960.webp',
    srcSet: '/visit-v1/store-640.webp 640w, /visit-v1/store-960.webp 960w, /visit-v1/store-1280.webp 1280w',
    alt: 'The Wag & Whisker shop front with a green awning, shelves of pet food inside and a golden retriever sitting at the door',
  },
}

// Day 0 is Sunday, matching Date.getDay(). Hours are 24-hour numbers.
export const HOURS = [
  { day: 'Sunday', open: 10, close: 20 },
  { day: 'Monday', open: 9, close: 21 },
  { day: 'Tuesday', open: 9, close: 21 },
  { day: 'Wednesday', open: 9, close: 21 },
  { day: 'Thursday', open: 9, close: 21 },
  { day: 'Friday', open: 9, close: 21 },
  { day: 'Saturday', open: 9, close: 22 },
]

export const DELIVERY = {
  title: 'Can’t come in? We deliver the same day.',
  steps: ['Order on WhatsApp', 'Packed in 30 minutes', 'At your door across Pune'],
}
