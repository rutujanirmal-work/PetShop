// Version 1, section 3: "Meet our pets". The breeds in store this week, one
// tab per kind of pet. No cattle here: cows and buffaloes are never sold.
// Photos: public/breeds-v1/<slug>-{360,640}.webp

export const MEET_PETS = {
  title: 'Meet our',
  titleEm: 'pets.',
  intro: 'Healthy, home-ready pets in store this week. Prices depend on the breed, so ask us on WhatsApp.',
  promiseTitle: 'Every pet comes with',
  promises: ['Vet health check', 'First vaccination', 'Diet chart', '7 days of WhatsApp support'],
}

const pet = (slug, name, meta, note, badges = ['Vet-checked', 'Vaccinated']) => ({
  slug,
  name,
  meta,
  note,
  badges,
  src: `/breeds-v1/${slug}-640.webp`,
  srcSet: `/breeds-v1/${slug}-360.webp 360w, /breeds-v1/${slug}-640.webp 640w`,
})

export const PET_TABS = [
  {
    name: 'Dogs',
    pets: [
      pet('labrador', 'Labrador Retriever', 'Age: 2 months', 'Friendly family dog, easy to train'),
      pet('golden-retriever', 'Golden Retriever', 'Age: 2 months', 'Gentle, loving and great with kids'),
      pet('german-shepherd', 'German Shepherd', 'Age: 2–3 months', 'Smart, loyal and protective'),
      pet('shih-tzu', 'Shih Tzu', 'Age: 2 months', 'Small and calm, perfect for flats'),
    ],
  },
  {
    name: 'Cats',
    pets: [
      pet('persian', 'Persian', 'Age: 3 months', 'Calm, cuddly and loves the indoors'),
      pet('himalayan', 'Himalayan', 'Age: 3 months', 'Fluffy, gentle and blue-eyed'),
      pet('siamese', 'Siamese', 'Age: 3 months', 'Talkative, playful and smart'),
      pet('british-shorthair', 'British Shorthair', 'Age: 3 months', 'Quiet and easy-going'),
    ],
  },
  {
    name: 'Birds',
    pets: [
      pet('budgie', 'Budgies', 'Age: 2–3 months', 'Cheerful and easy for beginners', ['Health-checked', 'Sold in pairs']),
      pet('lovebird', 'Lovebirds', 'Age: 3–4 months', 'Colourful and very affectionate', ['Health-checked', 'Sold in pairs']),
      pet('cockatiel', 'Cockatiel', 'Age: 3–4 months', 'Learns to whistle tunes', ['Health-checked']),
      pet('finch', 'Zebra Finches', 'Age: 2–3 months', 'Small, lively and easy to keep', ['Health-checked', 'Sold in pairs']),
    ],
  },
  {
    name: 'Fish',
    pets: [
      pet('goldfish', 'Oranda Goldfish', 'Age: 3–4 months', '2–3 inches. Hardy and great for beginners', ['Health-checked']),
      pet('betta', 'Betta', 'Age: 3–4 months', '2 inches. Bright colours, needs a small tank', ['Health-checked']),
      pet('angelfish', 'Angelfish', 'Age: 3–4 months', '2–3 inches. Graceful, for community tanks', ['Health-checked']),
      pet('koi', 'Koi', 'Age: 4–6 months', '3–4 inches. For ponds and big tanks', ['Health-checked']),
    ],
  },
  {
    name: 'Turtles & Rabbits',
    short: 'Small pets',
    pets: [
      pet('red-eared-slider', 'Red-eared Slider', 'Age: 1–2 months', 'Active swimmer, loves basking', ['Health-checked', 'With paperwork']),
      pet('map-turtle', 'Map Turtle', 'Age: 1–2 months', 'Calm, with a patterned shell', ['Health-checked', 'With paperwork']),
      pet('holland-lop', 'Holland Lop', 'Age: 2 months', 'Floppy ears, very gentle', ['Vet-checked']),
      pet('lionhead', 'Lionhead', 'Age: 2 months', 'Fluffy mane, playful', ['Vet-checked']),
    ],
  },
]
