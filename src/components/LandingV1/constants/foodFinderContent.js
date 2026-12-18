// Version 1, section 4: "Food finder". Three quick choices (pet, age, what
// matters most) show the right food; the food and the suggested extras can be
// added to a small cart, and the cart is sent as a WhatsApp order.
// No brand names: picks are food types. All prices are DEMO prices.

export const FOOD_FINDER = {
  title: 'What should',
  titleEm: 'they eat?',
  intro: 'Answer three quick questions, add what you need to the cart and order on WhatsApp.',
  steps: ['Your pet', 'Age', 'Any special need?'],
  pickLabel: 'Our pick',
  feedLabel: 'How much to feed',
  addLabel: 'Goes well with',
  cartTitle: 'Your cart',
  cartEmpty: 'Tap “Add” on any item to start your order.',
  freeDeliveryAt: 999, // DEMO
}

const item = (name, price) => ({ name, price })

// Each age: the food pick (with pack size and price), how much to feed and
// three extras. Each need: a one-line tip.
export const FOOD_PETS = [
  {
    name: 'Dogs',
    thumb: '/pets-v1/dogs-360.webp',
    ages: [
      {
        label: 'Puppy',
        hint: 'Under 1 year',
        food: { name: 'Puppy dry food with DHA', pack: '3 kg', price: 1299 },
        feed: '3–4 small meals a day',
        add: [item('Puppy milk powder', 349), item('Soft chew treats', 199), item('Calcium syrup', 249)],
      },
      {
        label: 'Adult',
        hint: '1–7 years',
        food: { name: 'Adult dry food, chicken', pack: '3 kg', price: 1149 },
        feed: '2 meals a day',
        add: [item('Wet food pouches (6)', 299), item('Dental chews', 249), item('Fish oil', 399)],
      },
      {
        label: 'Senior',
        hint: '7+ years',
        food: { name: 'Senior dry food, easy to digest', pack: '3 kg', price: 1399 },
        feed: '2 smaller meals a day',
        add: [item('Joint care tablets', 449), item('Soft wet food (6)', 329), item('Low-fat treats', 179)],
      },
    ],
    needs: [
      { label: 'No, regular food', tip: 'A complete, balanced food is all a healthy dog needs.' },
      { label: 'Weight control', tip: 'Pick the light version and keep treats to 10% of the day.' },
      { label: 'Sensitive stomach', tip: 'Choose one protein and switch foods slowly over 7 days.' },
      { label: 'Skin & coat', tip: 'Look for omega-3 and add a spoon of fish oil.' },
    ],
  },
  {
    name: 'Cats',
    thumb: '/pets-v1/cats-360.webp',
    ages: [
      {
        label: 'Kitten',
        hint: 'Under 1 year',
        food: { name: 'Kitten dry food with DHA', pack: '1.5 kg', price: 899 },
        feed: '3–4 small meals a day',
        add: [item('Kitten wet food (6)', 279), item('Kitten milk', 229), item('Lickable treats', 149)],
      },
      {
        label: 'Adult',
        hint: '1–7 years',
        food: { name: 'Adult dry food, ocean fish', pack: '1.5 kg', price: 799 },
        feed: '2 meals a day',
        add: [item('Wet food pouches (6)', 279), item('Cat grass kit', 149), item('Lickable treats', 149)],
      },
      {
        label: 'Senior',
        hint: '7+ years',
        food: { name: 'Senior food with kidney care', pack: '1.5 kg', price: 999 },
        feed: '3 small meals a day',
        add: [item('Soft wet food (6)', 299), item('Hairball paste', 249), item('Water fountain', 899)],
      },
    ],
    needs: [
      { label: 'No, regular food', tip: 'Mix dry and wet food so your cat drinks enough water.' },
      { label: 'Hairballs', tip: 'A hairball-control food plus weekly brushing works best.' },
      { label: 'Indoor cat', tip: 'Indoor recipes have fewer calories and more fibre.' },
      { label: 'Fussy eater', tip: 'Try small packs of two flavours before a big bag.' },
    ],
  },
  {
    name: 'Birds',
    thumb: '/pets-v1/birds-360.webp',
    ages: [
      {
        label: 'Baby',
        hint: 'Under 3 months',
        food: { name: 'Soft seed mix with egg food', pack: '500 g', price: 249 },
        feed: 'Fresh bowl every morning',
        add: [item('Millet sprays', 99), item('Cuttlebone', 79), item('Bird vitamins', 149)],
      },
      {
        label: 'Young',
        hint: '3–12 months',
        food: { name: 'Seed and pellet mix', pack: '1 kg', price: 349 },
        feed: '1–2 teaspoons per bird a day',
        add: [item('Millet sprays', 99), item('Mineral block', 89), item('Bird vitamins', 149)],
      },
      {
        label: 'Adult',
        hint: '1 year +',
        food: { name: 'Premium seed mix', pack: '1 kg', price: 299 },
        feed: '1–2 teaspoons per bird a day',
        add: [item('Mineral block', 89), item('Cuttlebone', 79), item('Bird bath', 199)],
      },
    ],
    needs: [
      { label: 'No, regular food', tip: 'Add fresh greens like spinach twice a week.' },
      { label: 'Moulting', tip: 'Give egg food and vitamins while new feathers grow.' },
      { label: 'Breeding pair', tip: 'Egg food and a calcium block help the hen lay safely.' },
    ],
  },
  {
    name: 'Fish',
    thumb: '/pets-v1/fish-360.webp',
    ages: [
      {
        label: 'Baby',
        hint: 'Under 2 months',
        food: { name: 'Baby fish micro pellets', pack: '50 g', price: 149 },
        feed: 'A tiny pinch 3 times a day',
        add: [item('Water conditioner', 179), item('Live-food culture', 199), item('Sponge filter', 349)],
      },
      {
        label: 'Young',
        hint: '2–6 months',
        food: { name: 'Small floating pellets', pack: '100 g', price: 199 },
        feed: 'Twice a day, what they eat in 2 minutes',
        add: [item('Water conditioner', 179), item('Freeze-dried bloodworms', 229), item('Air pump', 499)],
      },
      {
        label: 'Adult',
        hint: '6 months +',
        food: { name: 'Colour-boost pellets', pack: '250 g', price: 349 },
        feed: 'Twice a day, what they eat in 2 minutes',
        add: [item('Water conditioner', 179), item('Freeze-dried bloodworms', 229), item('Aquarium heater', 699)],
      },
    ],
    needs: [
      { label: 'No, regular food', tip: 'Feed less, not more: extra food makes the water dirty.' },
      { label: 'Bright colours', tip: 'Spirulina in the food brings out reds and blues.' },
      { label: 'Going on holiday', tip: 'A slow-release feeder block lasts up to 7 days.' },
    ],
  },
  {
    name: 'Turtles',
    thumb: '/pets-v1/turtles-360.webp',
    ages: [
      {
        label: 'Baby',
        hint: 'Under 1 year',
        food: { name: 'Small floating turtle pellets', pack: '100 g', price: 199 },
        feed: 'Once a day',
        add: [item('Calcium powder', 149), item('Dried shrimp', 179), item('UV lamp', 899)],
      },
      {
        label: 'Adult',
        hint: '1 year +',
        food: { name: 'Large turtle sticks', pack: '250 g', price: 299 },
        feed: 'Every other day',
        add: [item('Dried shrimp', 179), item('Calcium powder', 149), item('Basking dock', 599)],
      },
    ],
    needs: [
      { label: 'No, regular food', tip: 'Feed in a separate tub so the main tank stays clean.' },
      { label: 'Strong shell', tip: 'Calcium plus daily UV light keeps the shell hard.' },
    ],
  },
  {
    name: 'Rabbits',
    thumb: '/pets-v1/rabbits-360.webp',
    ages: [
      {
        label: 'Young',
        hint: 'Under 7 months',
        food: { name: 'Young-rabbit pellets', pack: '1 kg', price: 399 },
        feed: 'Unlimited hay, pellets twice a day',
        add: [item('Alfalfa hay', 299), item('Water bottle', 199), item('Chew sticks', 129)],
      },
      {
        label: 'Adult',
        hint: '7 months +',
        food: { name: 'Adult rabbit pellets', pack: '1 kg', price: 379 },
        feed: 'Unlimited hay, 1 tablespoon pellets per kg',
        add: [item('Timothy hay', 349), item('Chew toys', 149), item('Hay feeder', 249)],
      },
    ],
    needs: [
      { label: 'No, regular food', tip: 'Hay should be 80% of what a rabbit eats.' },
      { label: 'Teeth care', tip: 'Wooden chews and hay keep growing teeth short.' },
    ],
  },
  {
    name: 'Cattle',
    thumb: '/pets-v1/cattle-360.webp',
    feedOnly: true,
    ages: [
      {
        label: 'Calf',
        hint: 'Under 6 months',
        food: { name: 'Calf starter feed', pack: '25 kg', price: 899 },
        feed: 'Start with 100 g a day, increase slowly',
        add: [item('Mineral mixture (1 kg)', 149), item('Calcium supplement', 199), item('Dewormer', 99)],
      },
      {
        label: 'Young',
        hint: '6 months – 2 years',
        food: { name: 'Growing cattle feed', pack: '50 kg', price: 1399 },
        feed: '1–1.5 kg a day',
        add: [item('Mineral mixture (1 kg)', 149), item('Liver tonic', 249), item('Dewormer', 99)],
      },
      {
        label: 'Adult',
        hint: '2 years +',
        food: { name: 'High-protein cattle feed', pack: '50 kg', price: 1599 },
        feed: 'About 1 kg for every 2.5 litres of milk',
        add: [item('Mineral mixture (1 kg)', 149), item('Bypass fat (1 kg)', 299), item('Calcium liquid (5 L)', 449)],
      },
    ],
    needs: [
      { label: 'More milk', tip: 'Feed plus mineral mixture every day keeps milk yield steady.' },
      { label: 'Good health', tip: 'Deworm every 3 months and give clean water all day.' },
      { label: 'Pregnancy care', tip: 'Add calcium and minerals in the last 3 months.' },
    ],
  },
]
