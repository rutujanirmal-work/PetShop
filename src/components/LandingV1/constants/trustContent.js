// Version 1, section 7: "Why trust us". A sample pet passport (every pet goes
// home with one) beside the store's numbers and promises. All numbers are
// DEMO numbers.

export const TRUST = {
  kicker: 'Why pet parents trust us',
  title: 'Every pet leaves with',
  titleEm: 'a passport.',
  intro: 'A health record signed by our vet, so you know exactly what your new family member has had.',
}

export const PASSPORT = {
  label: 'Pet passport',
  number: 'No. WW-2612',
  photo: '/breeds-v1/labrador-360.webp',
  name: 'Bruno',
  details: [
    ['Breed', 'Labrador'],
    ['Age', '2 months'],
    ['Gender', 'Male'],
  ],
  checks: [
    ['Vet health check', '12 Dec'],
    ['First vaccine', '12 Dec'],
    ['Deworming', '10 Dec'],
    ['Diet chart', 'Given'],
  ],
  signedBy: 'Dr. A. Kulkarni, BVSc',
  stamp: 'Wag & Whisker',
}

export const STATS = [
  { value: 2009, label: 'Caring for Pune’s pets since', plain: true },
  { value: 25000, suffix: '+', label: 'Happy pets gone home' },
  { value: 4.9, decimals: 1, suffix: '★', label: 'Google rating, 1,800+ reviews' },
  { value: 12, label: 'Vets, groomers and pet experts' },
]

export const PROMISES = [
  { title: '7-day health guarantee', text: 'If your pet falls ill in the first week, our vet treats it free.' },
  { title: 'Trusted breeders only', text: 'We visit every breeder. No puppy mills, ever.' },
  { title: 'Always fresh stock', text: 'Food is checked for expiry every week, nothing near the date.' },
  { title: 'Free first vet visit', text: 'Your new pet’s first check-up at our clinic is on us.' },
]
