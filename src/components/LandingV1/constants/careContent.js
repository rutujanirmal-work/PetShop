// Version 1, section 6: "Care & maintenance". A bento grid of in-store and
// at-home services; each tile books on WhatsApp. Prices are DEMO prices.

export const CARE = {
  kicker: 'Care & maintenance',
  title: 'We look after them',
  titleEm: 'too.',
  intro: 'Grooming, vet checks, tank cleaning and boarding, by people who love animals.',
  whenTitle: 'Book a visit',
  whenHint: 'Pick a service, your pet and a day',
  whenOptions: ['Today', 'Tomorrow', 'This weekend'],
  bookAll: 'Book on WhatsApp',
}

const img = (slug) => ({
  src: `/care-v1/${slug}-640.webp`,
  srcSet: `/care-v1/${slug}-360.webp 360w, /care-v1/${slug}-640.webp 640w`,
})

export const SERVICES = [
  {
    slug: 'grooming',
    pets: ['Dog', 'Cat'],
    short: 'Grooming',
    name: 'Full grooming',
    tag: 'Most booked',
    from: 799,
    time: '90 min',
    for: 'Dogs & cats',
    includes: ['Bath and blow dry', 'Haircut and styling', 'Nail trim and ear clean', 'Tick and flea check'],
    ...img('grooming'),
  },
  {
    slug: 'vet',
    pets: ['Dog', 'Cat', 'Bird', 'Rabbit', 'Turtle'],
    short: 'Vet check',
    name: 'Vet check & vaccines',
    from: 499,
    time: '30 min',
    for: 'All pets',
    includes: ['Full health check', 'Vaccines and deworming'],
    ...img('vet'),
  },
  {
    slug: 'aquarium',
    pets: ['Fish', 'Turtle'],
    short: 'Aquarium',
    name: 'Aquarium cleaning',
    from: 599,
    time: 'At your home',
    for: 'Fish & turtles',
    includes: ['Water change and filter clean', 'Water test'],
    ...img('aquarium'),
  },
  {
    slug: 'boarding',
    pets: ['Dog', 'Cat', 'Bird'],
    short: 'Boarding',
    name: 'Pet boarding',
    from: 699,
    time: 'Per night',
    for: 'Dogs, cats & birds',
    includes: ['Own cosy space, daily walks', 'Photo updates on WhatsApp'],
    ...img('boarding'),
  },
]
