// Version 2, section 4: "Food they love". A wall of 20 photos of pets happily
// eating; the centre card steps through them every 2 s (top-left first)
// and shows that photo's food with an order button.
// Photos: public/food-v2/<group>-<n>-{480,640}.webp, cut from 2x2 grids.
// Order follows PET_ORDER; farm animals appear only with their feed.
export const FOOD_WALL = {
  kicker: 'Food they love',
  title: 'Food they',
  titleEm: 'can’t stop eating',
  nowLabel: 'Now serving',
  pause: 'Pause',
  play: 'Play',
}

const photo = (group, n) => ({
  src: `/food-v2/${group}-${n}-480.webp`,
  srcSet: `/food-v2/${group}-${n}-480.webp 480w, /food-v2/${group}-${n}-640.webp 640w`,
})

export const FOODS = [
  { ...photo('dogs', 1), name: 'Chicken & rice dry food', info: 'Real chicken first, with rice for easy digestion. Builds muscle and a shiny coat.', pets: ['Dogs'], pack: '3 kg', price: 899, alt: 'Golden retriever eating dry food from a steel bowl' },
  { ...photo('dogs', 2), name: 'Chicken jerky sticks', info: 'Slow-dried chicken breast, nothing else. A chewy reward for good boys and girls.', pets: ['Dogs'], pack: '200 g', price: 299, alt: 'Beagle taking a jerky stick from a hand' },
  { ...photo('dogs', 3), name: 'Puppy starter food', info: 'Small kibble with DHA and calcium for growing brains and bones, up to 12 months.', pets: ['Puppies'], pack: '1.2 kg', price: 549, alt: 'Labrador puppy eating from a blue bowl' },
  { ...photo('dogs', 4), name: 'Crunchy bone biscuits', info: 'Oven-baked milk biscuits. The crunch scrapes off plaque and keeps breath fresh.', pets: ['Dogs'], pack: '500 g', price: 199, alt: 'Shih Tzu munching a bone biscuit' },
  { ...photo('cats', 1), name: 'Tuna in gravy pouches', info: 'Tender tuna chunks in rich gravy, no added colours. Even fussy cats finish it.', pets: ['Cats'], pack: '6 × 85 g', price: 299, alt: 'White Persian cat eating wet food' },
  { ...photo('cats', 2), name: 'Ocean fish dry food', info: 'Complete daily food with taurine for eyes and heart. Helps control hairballs too.', pets: ['Cats'], pack: '1.2 kg', price: 649, alt: 'Grey cat eating dry food from a bowl' },
  { ...photo('cats', 3), name: 'Lickable cream treat', info: 'Smooth tuna cream fed straight from the tube. Great for bonding and giving pills.', pets: ['Cats', 'Kittens'], pack: '4 tubes', price: 249, alt: 'Ginger kitten licking a cream treat' },
  { ...photo('cats', 4), name: 'Budgie seed mix', info: 'A clean, dust-free blend of millet, canary seed and oats for chirpy budgies.', pets: ['Budgies'], pack: '1 kg', price: 149, alt: 'Two budgies eating seed mix' },
  { ...photo('birds-fish', 1), name: 'Millet sprays', info: 'Natural golden millet on the stalk. A favourite treat and great for hand-taming.', pets: ['Cockatiels', 'Budgies'], pack: '2 sprays', price: 99, alt: 'Cockatiel nibbling a millet spray' },
  { ...photo('birds-fish', 2), name: 'Fruit & nut mix', info: 'Dried papaya, apple, raisins and nuts. A crunchy treat for lovebirds and parrots.', pets: ['Lovebirds', 'Parrots'], pack: '250 g', price: 199, alt: 'Two lovebirds eating chopped fruit' },
  { ...photo('birds-fish', 3), name: 'Goldfish flakes', info: 'Floating flakes with spirulina for bright colour. Easy to digest, keeps water clear.', pets: ['Goldfish'], pack: '100 g', price: 99, alt: 'Goldfish swimming up to eat flakes' },
  { ...photo('birds-fish', 4), name: 'Tropical micro pellets', info: 'Tiny slow-sinking pellets for small mouths. Feeds guppies, tetras and mollies.', pets: ['Small fish'], pack: '50 g', price: 129, alt: 'Colourful guppies eating pellets' },
  { ...photo('turtle-rabbit', 1), name: 'Turtle food sticks', info: 'Floating sticks with calcium and vitamin D3 for a strong, smooth shell.', pets: ['Turtles'], pack: '250 g', price: 149, alt: 'Turtle eating food sticks in water' },
  { ...photo('turtle-rabbit', 2), name: 'Dried river shrimp', info: 'Sun-dried whole shrimp, packed with protein. A crunchy treat twice a week.', pets: ['Turtles'], pack: '100 g', price: 179, alt: 'Turtle eating dried shrimp on a rock' },
  { ...photo('turtle-rabbit', 3), name: 'Timothy hay', info: 'Fresh, green, long-strand hay to eat all day. Keeps teeth and tummy healthy.', pets: ['Rabbits', 'Guinea pigs'], pack: '1 kg', price: 349, alt: 'Holland Lop rabbit munching hay' },
  { ...photo('turtle-rabbit', 4), name: 'Rabbit pellets', info: 'High-fibre pellets with alfalfa and carrot, no added sugar. Serve with hay.', pets: ['Rabbits'], pack: '1 kg', price: 299, alt: 'White rabbit eating a carrot by a bowl of pellets' },
  { ...photo('farm', 1), name: 'Cattle feed', info: 'Balanced pellets with protein, energy and minerals for better milk yield.', pets: ['Cows'], pack: '50 kg', price: 1199, alt: 'Gir cow eating cattle feed from a trough' },
  { ...photo('farm', 2), name: 'Mineral mixture', info: 'Calcium, phosphorus and trace minerals to mix in daily feed. Helps milk and bones.', pets: ['Buffaloes', 'Cows', 'Goats'], pack: '5 kg', price: 349, alt: 'Buffalo eating feed with mineral mixture' },
  { ...photo('farm', 3), name: 'Goat feed', info: 'A grain and protein mix for goats. Supports healthy growth, weight and milk.', pets: ['Goats'], pack: '25 kg', price: 899, alt: 'Goat eating grain feed from a trough' },
  { ...photo('farm', 4), name: 'Horse feed', info: 'Oats, maize and bran with vitamins. Steady energy for work and a glossy coat.', pets: ['Horses'], pack: '25 kg', price: 1499, alt: 'Horse eating oats from a bucket' },
]

export const STEP_MS = 2000
