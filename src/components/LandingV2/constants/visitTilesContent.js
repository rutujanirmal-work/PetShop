// Version 2, section 8: "Visit & delivery". Two simple tiles side by side:
// come to the store, or order and we deliver. The address is a DEMO
// address; "Get directions" opens Auto Appy's own location.
export const VISIT = {
  kicker: 'Visit or order',
  title: 'Two ways to get',
  titleEm: 'what your pet needs',
  store: {
    tag: 'Come in',
    title: 'Visit our store',
    address: ['Shop 4, Green Leaf Arcade', 'Baner Road, Baner, Pune 411045'],
    facts: ['Opposite Orchid School', 'Free parking', 'Pets on a leash welcome'],
    directions: 'Get directions',
    openNow: 'Open now',
    closed: 'Closed now',
    img: { src: '/hero-v2/cat-480.webp', w: 480, h: 658, alt: '' },
  },
  delivery: {
    tag: 'We come to you',
    title: 'Same-day delivery',
    text: 'Food, treats, toys and medicines at your door anywhere in Pune.',
    stats: [
      { value: '30 min', label: 'packing' },
      { value: '₹999+', label: 'free delivery' },
      { value: '9am–9pm', label: 'orders, every day' },
    ],
    order: 'Order on WhatsApp',
    img: { src: '/lineup-v2/golden-480.webp', w: 480, h: 570, alt: '' },
  },
}

export const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
