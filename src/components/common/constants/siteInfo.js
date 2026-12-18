// Wag & Whisker is a demo pet store. The name is dummy; every contact
// detail is Auto Appy's official one (from autoappy.com), so the pitch
// leads back to us.

export const SITE = {
  name: 'Wag & Whisker',
  city: 'Pune, Maharashtra',
  mapHref: 'https://www.google.com/maps/search/?api=1&query=Auto+Appy+Pune',
  email: 'support@autoappy.com',
  phone: '+91 93073 61387',
  phoneHref: 'tel:+919307361387',
  whatsappHref: 'https://wa.me/919307361387',
}

export const BUILT_BY = { name: 'Auto Appy', href: 'https://autoappy.com/' }

// WhatsApp chat link with a ready-made first message.
export const whatsappLink = (message = `Hi ${SITE.name}, I'd like to know more about your pets and products.`) =>
  `${SITE.whatsappHref}?text=${encodeURIComponent(message)}`

// Section anchors shared by the navbar, hero cover lines and CTAs.
// Every pet list on the site follows PET_ORDER.
export const SECTION_IDS = {
  pets: 'shop-by-pet',
  meet: 'meet-our-pets',
  food: 'food-finder',
  shop: 'bestsellers',
  care: 'care',
  trust: 'why-us',
  stories: 'stories',
  visit: 'visit',
  contact: 'contact',
}

// Cattle is feed only: cows and buffaloes are never sold as pets.
export const PET_ORDER = ['Dogs', 'Cats', 'Birds', 'Fish', 'Turtles', 'Rabbits', 'Cattle feed']
