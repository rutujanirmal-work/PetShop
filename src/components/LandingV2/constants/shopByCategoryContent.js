// Version 2, section 2: "Shop by category". Eight tabs, four products each.
// Every product has two photos in public/shop-v2: the product on cream
// (<cat>-products-<n>) and a pet using it (<cat>-pets-<n>), shown on hover.
// Farm animals appear only with their feed: they are never sold here.
export const SHOP_BY_CATEGORY = {
  kicker: 'Shop by category',
  title: 'Things they’ll',
  titleEm: 'actually use',
  text: 'Hover a product to see a pet using it. Order on WhatsApp, delivered across Pune.',
  hint: 'Tap a photo to see it in use',
}

export const CATEGORIES = [
  {
    id: 'wear',
    label: 'Wear',
    items: [
      { name: 'Padded harness + leash', info: 'Soft mesh, no pull on the neck, reflective trim.', price: 649, pets: ['Dogs', 'Cats'], alt: 'Orange padded harness with a navy leash', useAlt: 'Beagle wearing the orange harness on a walk' },
      { name: 'Knitted winter sweater', info: 'Warm cable knit for Pune winters, easy to slip on.', price: 549, pets: ['Dogs', 'Cats'], alt: 'Mustard knitted pet sweater', useAlt: 'Grey cat wearing the mustard sweater on a sofa' },
      { name: 'Paw print bandana collar', info: 'Cotton bandana on a quick-release buckle collar.', price: 249, pets: ['Dogs', 'Cats'], alt: 'Navy bandana collar with white paw prints', useAlt: 'Golden retriever wearing the paw print bandana' },
      { name: 'Hooded raincoat', info: 'Waterproof with a hood, keeps monsoon walks dry.', price: 699, pets: ['Dogs'], alt: 'Yellow hooded dog raincoat', useAlt: 'Small dog wearing the yellow raincoat in the rain' },
    ],
  },
  {
    id: 'play',
    label: 'Play',
    items: [
      { name: 'Rope tug toy', info: 'Tough cotton rope that also cleans teeth.', price: 199, pets: ['Dogs'], alt: 'Braided orange and navy rope toy', useAlt: 'Labrador puppy tugging the rope toy' },
      { name: 'Feather wand teaser', info: 'Feathers and a bell for daily chase-and-pounce.', price: 149, pets: ['Cats'], alt: 'Cat teaser wand with colourful feathers', useAlt: 'Tabby cat leaping at the feather wand' },
      { name: 'Rubber ball set of 3', info: 'Bouncy, chew-safe and easy to spot on grass.', price: 249, pets: ['Dogs'], alt: 'Three rubber balls in orange, teal and yellow', useAlt: 'Border Collie running with the orange ball' },
      { name: 'Crinkle play tunnel', info: 'Folds flat; crinkly fabric they love to hide in.', price: 599, pets: ['Cats', 'Rabbits'], alt: 'Teal crinkle play tunnel', useAlt: 'White rabbit peeking out of the play tunnel' },
    ],
  },
  {
    id: 'eat',
    label: 'Food & treats',
    items: [
      { name: 'Grain-free dry food, 3 kg', info: 'High-protein kibble with real chicken first.', price: 899, pets: ['Dogs'], alt: 'Kraft bag of dry dog food with kibble', useAlt: 'Golden retriever eating kibble from a bowl' },
      { name: 'Wet food pouches, pack of 3', info: 'Tuna and chicken in gravy, no added colours.', price: 199, pets: ['Cats'], alt: 'Three wet cat food pouches', useAlt: 'White Persian cat eating wet food' },
      { name: 'Chicken jerky sticks', info: 'Single-ingredient chicken, slow dried for training.', price: 299, pets: ['Dogs'], alt: 'Jar of chicken jerky sticks', useAlt: 'Beagle taking a jerky stick from a hand' },
      { name: 'Steel bowl, non-slip', info: 'Rust-proof steel on a rubber base that won’t slide.', price: 249, pets: ['Dogs', 'Cats', 'Rabbits'], alt: 'Steel pet bowl on a navy rubber base', useAlt: 'German Shepherd puppy eating from the steel bowl' },
    ],
  },
  {
    id: 'sleep',
    label: 'Beds',
    items: [
      { name: 'Fluffy donut bed', info: 'Raised rim to rest their head, machine washable.', price: 899, pets: ['Dogs', 'Cats'], alt: 'Round grey fluffy donut bed', useAlt: 'Shih Tzu asleep in the donut bed' },
      { name: 'Felt cat cave', info: 'Hand-felted wool den, cosy and private.', price: 999, pets: ['Cats'], alt: 'Grey felt cat cave bed', useAlt: 'Grey cat peeking out of the felt cave' },
      { name: 'Wooden hideout house', info: 'Chew-safe pine; a quiet corner to hop into.', price: 749, pets: ['Rabbits'], alt: 'Small wooden rabbit hideout house', useAlt: 'Holland Lop rabbit in the wooden hideout' },
      { name: 'Fleece blanket', info: 'Soft fleece for the sofa, crate or car.', price: 399, pets: ['Dogs', 'Cats', 'Rabbits'], alt: 'Orange fleece blanket with paw prints', useAlt: 'Pug sleeping under the fleece blanket' },
    ],
  },
  {
    id: 'groom',
    label: 'Grooming',
    items: [
      { name: 'Slicker brush', info: 'Fine pins lift loose fur and tangles gently.', price: 249, pets: ['Dogs', 'Cats', 'Rabbits'], alt: 'Wooden slicker brush', useAlt: 'Pomeranian being brushed' },
      { name: 'Natural pet shampoo', info: 'Oatmeal and aloe, mild on sensitive skin.', price: 299, pets: ['Dogs', 'Cats'], alt: 'Amber bottle of pet shampoo', useAlt: 'Golden retriever puppy in a foamy bath' },
      { name: 'Nail clipper', info: 'Sharp steel blade with a safety guard.', price: 199, pets: ['Dogs', 'Cats', 'Rabbits'], alt: 'Pet nail clipper with orange handles', useAlt: 'A dog getting its nails trimmed' },
      { name: 'Grooming glove', info: 'Brush while you pet; loose fur sticks to the glove.', price: 179, pets: ['Dogs', 'Cats', 'Rabbits'], alt: 'Teal silicone grooming glove', useAlt: 'Tabby cat being stroked with the grooming glove' },
    ],
  },
  {
    id: 'birds',
    label: 'Bird care',
    items: [
      { name: 'Mixed seed jar, 1 kg', info: 'Millet, canary seed and oats for daily feeding.', price: 149, pets: ['Budgies', 'Lovebirds'], alt: 'Glass jar of mixed bird seed', useAlt: 'Two budgies eating seed from a dish' },
      { name: 'Domed bird cage', info: 'Roomy cage with perches and a pull-out tray.', price: 1499, pets: ['Budgies', 'Lovebirds'], alt: 'White domed bird cage', useAlt: 'Lovebirds sitting inside the white cage' },
      { name: 'Beaded swing toy', info: 'Wooden beads and a bell to keep birds busy.', price: 129, pets: ['Budgies', 'Cockatiels'], alt: 'Colourful beaded bird swing', useAlt: 'Budgie sitting on the beaded swing' },
      { name: 'Millet sprays, pair', info: 'Natural treat birds love to nibble on.', price: 99, pets: ['Budgies', 'Cockatiels'], alt: 'Two golden millet sprays', useAlt: 'Cockatiel nibbling a millet spray' },
    ],
  },
  {
    id: 'water',
    label: 'Fish & turtles',
    items: [
      { name: 'Fish flakes', info: 'Colour-boosting flakes that float, less mess.', price: 99, pets: ['Fish'], alt: 'Tub of colourful fish flakes', useAlt: 'Goldfish swimming up to eat flakes' },
      { name: 'Planted starter tank', info: 'Glass tank with plants, pebbles and filter.', price: 1999, pets: ['Fish'], alt: 'Small planted glass aquarium', useAlt: 'Planted aquarium with small colourful fish' },
      { name: 'Turtle food sticks', info: 'Floating sticks with calcium for a strong shell.', price: 149, pets: ['Turtles'], alt: 'Green pouch of turtle food sticks', useAlt: 'Turtle eating food sticks' },
      { name: 'Basking dock', info: 'Floats with the water level, easy to climb.', price: 399, pets: ['Turtles'], alt: 'Stone-look turtle basking dock', useAlt: 'Turtle resting on the basking dock' },
    ],
  },
  {
    id: 'farm',
    label: 'Farm feed',
    items: [
      { name: 'Cattle feed, 50 kg', info: 'Balanced pellets for better milk yield.', price: 1199, pets: ['Cow', 'Buffalo'], alt: 'Green sack of cattle feed with pellets', useAlt: 'Gir cow eating cattle feed pellets' },
      { name: 'Mineral mixture, 5 kg', info: 'Adds calcium and minerals to daily feed.', price: 349, pets: ['Cow', 'Buffalo', 'Goat'], alt: 'White tub of mineral mixture powder', useAlt: 'Buffalo eating feed with mineral mixture' },
      { name: 'Goat feed, 25 kg', info: 'Grain mix for healthy growth and weight.', price: 899, pets: ['Goat'], alt: 'Yellow sack of goat feed', useAlt: 'Goat eating mixed grain feed' },
      { name: 'Horse feed, 25 kg', info: 'Oats and muesli for energy and a shiny coat.', price: 1499, pets: ['Horse'], alt: 'Brown sack of horse feed', useAlt: 'Horse eating oats from a bucket' },
    ],
  },
]

export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`
