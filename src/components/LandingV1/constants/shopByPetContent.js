// Version 1, section 2: "Shop by pet". Story circles for the six kinds of
// pets we sell, plus cattle feed (cows and buffaloes are never sold, only
// their feed and supplies). Order follows PET_ORDER.

export const SHOP_BY_PET = {
  title: 'Pick your',
  titleEm: 'pet.',
  intro: 'Six kinds of pets and everything they need, plus feed for your cows and buffaloes.',
}

// public/pets-v1/<slug>-<w>.webp
const img = (slug) => ({
  src: `/pets-v1/${slug}-640.webp`,
  srcSet: `/pets-v1/${slug}-360.webp 360w, /pets-v1/${slug}-640.webp 640w`,
  thumb: `/pets-v1/${slug}-360.webp`,
})

export const PET_AISLES = [
  {
    name: 'Dogs',
    line: 'Healthy puppies and everything a dog needs, all in one place.',
    groups: [
      { label: 'Pets available', items: 'Labrador, Golden Retriever, German Shepherd, Beagle, Shih Tzu, Pug' },
      { label: 'Food', items: 'Dry food, wet food, puppy food, treats' },
      { label: 'Accessories', items: 'Collars, leashes, beds, bowls, toys' },
      { label: 'Care', items: 'Shampoo, brushes, tick and flea care, vitamins' },
    ],
    count: '640+', // DEMO
    alt: 'A fluffy Siberian husky puppy sitting',
    ...img('dogs'),
  },
  {
    name: 'Cats',
    line: 'Cute kittens and everything to keep your cat happy at home.',
    groups: [
      { label: 'Pets available', items: 'Persian, Himalayan, Siamese, British Shorthair' },
      { label: 'Food', items: 'Dry food, wet food, kitten food, treats' },
      { label: 'Accessories', items: 'Litter boxes, scratchers, beds, carriers, toys' },
      { label: 'Care', items: 'Cat litter, shampoo, hairball care, vitamins' },
    ],
    count: '420+', // DEMO
    alt: 'A grey British shorthair cat sitting',
    ...img('cats'),
  },
  {
    name: 'Birds',
    line: 'Friendly pet birds with the right food and a proper cage.',
    groups: [
      { label: 'Pets available', items: 'Budgies, Lovebirds, Cockatiels, Finches' },
      { label: 'Food', items: 'Seed mixes, millet sprays, pellets' },
      { label: 'Accessories', items: 'Cages, perches, nests, swings, feeders' },
      { label: 'Care', items: 'Vitamins, bird baths, cage cleaners' },
    ],
    count: '180+', // DEMO
    alt: 'Two colourful lovebirds on a wooden perch',
    ...img('birds'),
  },
  {
    name: 'Fish',
    line: 'Healthy live fish and full tank setups. We help you set it up too.',
    groups: [
      { label: 'Pets available', items: 'Goldfish, Betta, Guppy, Angelfish, Koi, Molly' },
      { label: 'Food', items: 'Flakes, pellets, frozen food' },
      { label: 'Accessories', items: 'Tanks, filters, air pumps, lights, decor' },
      { label: 'Care', items: 'Water conditioner, medicines, test kits' },
    ],
    count: '260+', // DEMO
    alt: 'Two orange goldfish in a round glass bowl',
    ...img('fish'),
  },
  {
    name: 'Turtles',
    line: 'Pet turtles with everything for a proper home. Sold with paperwork.',
    groups: [
      { label: 'Pets available', items: 'Red-eared Slider, Map Turtle' },
      { label: 'Food', items: 'Turtle pellets, dried shrimp' },
      { label: 'Accessories', items: 'Tanks, basking docks, UV lamps' },
      { label: 'Care', items: 'Water conditioner, calcium supplements' },
    ],
    count: '60+', // DEMO
    alt: 'A red-eared slider turtle',
    ...img('turtles'),
  },
  {
    name: 'Rabbits',
    line: 'Gentle rabbits, fresh hay and roomy hutches for a happy bunny.',
    groups: [
      { label: 'Pets available', items: 'Holland Lop, Lionhead, Netherland Dwarf' },
      { label: 'Food', items: 'Fresh hay, pellets, treats' },
      { label: 'Accessories', items: 'Hutches, water bottles, bowls, chew toys' },
      { label: 'Care', items: 'Grooming brushes, bedding, vitamins' },
    ],
    count: '90+', // DEMO
    alt: 'A white fluffy rabbit sitting',
    ...img('rabbits'),
  },
  {
    name: 'Cattle feed',
    short: 'Cattle',
    tag: 'Feed only',
    line: 'Good feed for cows and buffaloes. We sell feed only, not animals.',
    groups: [
      { label: 'Feed', items: 'Cattle feed, cotton seed cake, maize feed' },
      { label: 'Supplements', items: 'Mineral mix, calcium, liver tonic' },
    ],
    count: '45+', // DEMO
    alt: 'A sack of cattle feed pellets with a steel bowl of pellets',
    ...img('cattle'),
  },
]
