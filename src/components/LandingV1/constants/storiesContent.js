// Version 1, section 8: "Pet parent stories", shown as WhatsApp chats with
// the store. Names, areas, messages and the rating are DEMO content; pet
// photos reuse the breed tiles.

export const STORIES = {
  kicker: 'Pet parent stories',
  title: 'Straight from our',
  titleEm: 'WhatsApp.',
  intro: 'We share a pet’s first week with every family. Here is what they send us back.',
  rating: '4.9',
  reviews: '1,800+ Google reviews',
  cta: 'Share your story',
}

const breed = (slug) => `/breeds-v1/${slug}-360.webp`

export const CHATS = [
  {
    name: 'Sneha Joshi',
    area: 'Kothrud',
    color: '#f5a524',
    messages: [
      { from: 'them', img: breed('labrador'), text: 'Bruno slept through the night for the first time! The diet chart you gave is working so well 🐶', time: '10:42 am' },
      { from: 'us', text: 'So happy to hear this! Give Bruno a hug from all of us.', time: '10:45 am' },
    ],
  },
  {
    name: 'Rahul Deshmukh',
    area: 'Baner',
    color: '#5b8def',
    messages: [{ from: 'them', text: 'Ordered cat food at 11, got it by 2 pm. Same day delivery is real here 🙌', time: '2:06 pm' }],
  },
  {
    name: 'Ayesha Khan',
    area: 'Viman Nagar',
    color: '#e5677b',
    messages: [
      { from: 'them', img: breed('persian'), text: 'Mishti after her first grooming. She looks like a cloud!', time: '6:18 pm' },
      { from: 'us', text: 'She was such a good girl in the bath 😄', time: '6:20 pm' },
    ],
  },
  {
    name: 'Prakash Pawar',
    area: 'Hadapsar',
    color: '#179c4a',
    messages: [{ from: 'them', text: 'The cattle feed you suggested really helped. My cows are giving 2 litres more milk every day.', time: '8:05 am' }],
  },
  {
    name: 'Neha Kulkarni',
    area: 'Aundh',
    color: '#8b5cf6',
    messages: [
      { from: 'them', img: breed('budgie'), text: 'Kiwi and Mango are singing all morning. Thank you for helping us set up the cage!', time: '9:31 am' },
    ],
  },
  {
    name: 'Vikram Shah',
    area: 'Wakad',
    color: '#0ea5a4',
    messages: [
      { from: 'them', text: 'Your team cleaned our aquarium at home. Water is crystal clear and the fish look so active now.', time: '5:47 pm' },
      { from: 'us', text: 'Thank you! See you in 4 weeks for the next clean 🐠', time: '5:50 pm' },
    ],
  },
  {
    name: 'Priya Nair',
    area: 'Kharadi',
    color: '#f97316',
    messages: [
      { from: 'them', img: breed('holland-lop'), text: 'Coco is 3 months with us now. Vet check says perfectly healthy 💚', time: '12:14 pm' },
    ],
  },
  {
    name: 'Amit Bhosale',
    area: 'Pimple Saudagar',
    color: '#64748b',
    messages: [
      { from: 'them', text: 'Left Simba for boarding for 5 days. Got photos every evening. Felt like he was at home.', time: '7:40 pm' },
      { from: 'us', text: 'Simba was the star of the play area all week!', time: '7:42 pm' },
    ],
  },
]
