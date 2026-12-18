// Version 1 hero: centred headline on white, the pets playing below it.

export const EYEBROW = "Pune's complete pet store"

export const HEADLINE = [
  { text: 'Everything they love,' },
  { text: 'under one ', em: 'roof.' },
]

export const DECK =
  'Vet-checked pets, honest food, toys and care for dogs, cats, birds, fish, turtles and rabbits. Cattle feed too.'

// Two quick facts under the buttons.
export const CORNERS = {
  left: { value: '2,000+', label: 'products for pets and cattle' }, // DEMO
  right: { value: 'Same day', label: 'home delivery across Pune' },
}

// public/hero-v1/pets-<w>.webp, preloaded by index.html (keep in step).
const PETS_WIDTHS = [640, 960, 1280, 1600]
export const PETS = {
  src: '/hero-v1/pets-960.webp',
  srcSet: PETS_WIDTHS.map((w) => `/hero-v1/pets-${w}.webp ${w}w`).join(', '),
  sizes: '(max-width: 1023px) 100vw, 56vw',
  width: 1600,
  height: 803,
  alt: 'A golden retriever puppy, a ginger kitten, a beagle puppy, a lop-eared rabbit and a green budgie playing together',
}
