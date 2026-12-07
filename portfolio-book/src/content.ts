/* =============================================================================
   CONTENT — edit everything about the portfolio here.
   -----------------------------------------------------------------------------
   • Text, links and project data live in this one file.
   • Images: every `media` field accepts either your own picture
     (files live in /public/images):
       img('my-shot', 'alt text')  →  { type: 'image', src: 'images/my-shot.webp', alt }
     or a built-in artwork: { type: 'art', art: 'synth', alt: '…' }
   • The spreads' layouts live in src/spreads/ (one component per spread).
   ============================================================================= */

export type ArtName =
  | 'synth'
  | 'device'
  | 'atlas'
  | 'landscape'
  | 'phones'
  | 'portrait';

export type Media =
  | { type: 'art'; art: ArtName; alt: string }
  | { type: 'image'; src: string; alt: string };

export interface Link {
  label: string;
  href: string;
}

export interface Stat {
  value: string;
  label: string;
}

/** One sculpture in the Plates index. */
export interface Plate {
  title: string;
  note: string;
  media: Media;
}

export interface Project {
  /** Short running title used in the page header, contents and controls. */
  title: string;
  kicker: string;
  client: string;
  year: string;
  role: string;
  headline: string;
  summary: string;
  body: string[];
  stats: Stat[];
  quote?: { text: string; by: string };
  link: Link;
  media: { hero: Media; secondary?: Media };
  /** Free-form extra labels a layout may use. */
  extra?: Record<string, string>;
}

const img = (name: string, alt: string): Media => ({ type: 'image', src: `images/${name}.webp`, alt });

export const site = {
  name: 'LO Origins',
  wordmark: 'lo origins',
  role: 'Faceted animal sculpture & collectible trophies',
  location: 'Studio & gallery — shipping worldwide',
  email: 'hello@loorigins.com',
  availability: 'Taking commissions for 2027',
  years: '2024 — 2026',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'Pinterest', href: 'https://pinterest.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Behance', href: 'https://www.behance.net/' },
  ] as Link[],
};

export const intro = {
  label: 'Selected Works, Vol. 01',
  headline: ['Every facet,', 'an origin story.'],
  text:
    'LO Origins makes animals out of light: faceted bodies in lacquer, gemstone and gold, each one set on a hand-split block of black stone with a glowing edge. This book collects four series and the full index of plates.',
  meta: [
    { label: 'Medium', value: 'Lacquer · Gold leaf · Stone' },
    { label: 'Mark', value: 'The LO hexagon' },
    { label: 'Works', value: '24 in this volume' },
  ],
  howTo:
    'Click a page edge, drag a corner, swipe, or use the ← → keys to turn pages. Click a plate to see it large. Esc closes the book.',
};

export const projects: Project[] = [
  {
    title: 'Zodiac Hall',
    kicker: 'Clock-tower series',
    client: 'Zodiac Hall',
    year: '2026',
    role: 'Bronze, gold, clockwork',
    headline: 'Time, kept by dragons.',
    summary:
      'A series of zodiac clock towers: Art Deco bronze columns with a working dial, each climbed by the animal of its year.',
    body: [
      'Each tower is built like a stepped skyscraper in brushed bronze, with the LO hexagon cast into its plinth.',
      'The animals coil, climb and perch on the architecture, so the clock face becomes part of the story of the year.',
    ],
    stats: [
      { value: '12', label: 'animals, one per year' },
      { value: '1', label: 'dial on every tower' },
    ],
    link: { label: 'Enquire about the series', href: 'mailto:hello@loorigins.com?subject=Zodiac%20Hall' },
    media: {
      hero: img('dragon-clock', 'A ruby-and-gold dragon coiled around a bronze Art Deco clock tower, lit in red on black.'),
      secondary: img('monkey-tree', 'A small monkey climbing a bronze tree that grows out of a clock tower, golden leaves at the top.'),
    },
    extra: {
      callout: 'Ruby lacquer · brushed bronze',
      rightHeadline: 'a monkey for the year of the monkey',
      rightText: '',
    },
  },
  {
    title: 'Pop Safari',
    kicker: 'Primary-colour series',
    client: 'Pop Safari',
    year: '2025',
    role: 'Lacquered resin, stone',
    headline: 'Big cats, in primary colours.',
    summary:
      'The wild animals of the collection, faceted and painted in red, yellow and cobalt, then set loose on slabs of black stone.',
    body: [
      'Every stripe and rosette follows the facets, so the pattern breaks and re-forms as you walk around the piece.',
      'A gold LO hexagon is set into each animal, like a brand on the shoulder, and repeated on the plinth.',
    ],
    stats: [
      { value: '3', label: 'colours, no gradients' },
      { value: '4', label: 'animals so far' },
      { value: '1', label: 'gold seal each' },
    ],
    link: { label: 'Enquire about the series', href: 'mailto:hello@loorigins.com?subject=Pop%20Safari' },
    media: {
      hero: img('tiger', 'A prowling tiger sculpture in faceted red, yellow and black stripes on a black stone base.'),
    },
  },
  {
    title: 'Kintsugi',
    kicker: 'Obsidian & gold',
    client: 'Kintsugi',
    year: '2025',
    role: 'Black glass, gold seams',
    headline: 'Broken rock, mended in gold.',
    summary: 'Monkey King on a mountain of black stone, its cracks filled with gold, after the Japanese art of kintsugi.',
    body: [
      'The body is cut from black faceted glass with every edge traced in gold, so the figure looks drawn in light.',
      'The mountain beneath is split and repaired with gold seams: a reminder that the cracks are part of the origin story.',
    ],
    stats: [
      { value: '1', label: 'staff across the shoulders' },
      { value: '24k', label: 'gold seams' },
      { value: '1', label: 'golden peach' },
    ],
    quote: {
      text: 'The cracks are where the light gets in, so we filled them with gold.',
      by: 'LO Origins studio notes',
    },
    link: { label: 'Enquire about this piece', href: 'mailto:hello@loorigins.com?subject=Kintsugi' },
    media: {
      hero: img('monkey-kintsugi', 'Monkey King in black faceted glass outlined in gold, sitting on a black rock cracked with gold seams.'),
    },
  },
  {
    title: 'Legends',
    kicker: 'Mythic series',
    client: 'Legends',
    year: '2026',
    role: 'Gold, ruby, sapphire',
    headline: 'Heroes on a cloud.',
    summary:
      'The Monkey King, mid-leap on a cloud of white and gold, staff in hand, shading his eyes to look for the next adventure.',
    body: [
      'Gold fur, a ruby cape and sapphire trousers: the classic colours of the hero, rebuilt facet by facet.',
    ],
    stats: [
      { value: '72', label: 'transformations' },
      { value: '1', label: 'cloud' },
      { value: '∞', label: 'mischief' },
    ],
    link: { label: 'Enquire about the series', href: 'mailto:hello@loorigins.com?subject=Legends' },
    media: {
      hero: img('monkey-king', 'The Monkey King in faceted gold with a red cape and blue trousers, leaping from a white-and-gold cloud.'),
    },
  },
];

/** The Plates index: the rest of the collection, in two groups. */
export const plates: { studio: Plate[]; gallery: Plate[] } = {
  studio: [
    { title: 'Pearl Dragon', note: 'Ruby, emerald, gold', media: img('dragon-pearl', 'A long red-and-gold dragon holding a golden pearl above a white cloud.') },
    { title: 'Golden Fleece', note: 'Gem wool, gold horns', media: img('ram-gem', 'A reclining ram with wool of red and gold gems.') },
    { title: 'Obsidian Ram', note: 'Black glass, red horns', media: img('ram-obsidian', 'A black faceted ram with red-and-gold horns.') },
    { title: 'Ember Ibex', note: 'Red lacquer, gold', media: img('ibex-ember', 'A red-and-gold ibex standing on a black rock.') },
    { title: 'Compass Leopard', note: 'Lacquer, bronze dial', media: img('leopard-clock', 'A pop-art leopard sitting around a bronze compass clock.') },
    { title: 'Pangolin', note: 'Black and gold scales', media: img('pangolin', 'A standing pangolin with black and gold scales.') },
    { title: 'Arowana', note: 'Red and gold, sapphire wave', media: img('arowana', 'A red-and-gold arowana leaping from a blue faceted wave.') },
    { title: 'Hornbill', note: 'Black, orange casque', media: img('hornbill', 'A black hornbill with a red and yellow casque on a branch.') },
    { title: 'Sea Turtle', note: 'Jade, sapphire, gold', media: img('turtle', 'A sea turtle with a jade-and-gold shell swimming above coral.') },
  ],
  gallery: [
    { title: 'Snow Leopard', note: '2024 · 122 × 28 × 56 cm', media: img('snow-leopard-gallery', 'A pop-art snow leopard on a white plinth beneath the LO Origins wall sign.') },
    { title: 'Elephant', note: 'Primary colours', media: img('elephant', 'An elephant with its trunk raised, in red, yellow and blue facets.') },
    { title: 'Eagle', note: 'Wings open', media: img('eagle', 'An eagle with outstretched yellow, orange and blue wings on a black column.') },
    { title: 'Ibex', note: 'Cobalt and yellow', media: img('ibex-gallery', 'A blue, white and yellow ibex on a black rock in a white gallery.') },
    { title: 'Red-crowned Crane', note: 'One leg, one wing', media: img('crane', 'A white crane with black and blue wings, standing on one leg.') },
    { title: 'Snowy Owl', note: 'Ivory, lapis', media: img('owl', 'A white owl with blue and black facets on a dark stone.') },
    { title: 'Red Panda', note: 'On a bronze branch', media: img('red-panda', 'A red panda with a striped red-and-blue tail on a bronze branch.') },
    { title: 'Tapir', note: 'Black, pearl, gold band', media: img('tapir', 'A black and pearl-white tapir with gold bands.') },
    { title: 'Yak', note: 'Black, red and blue mantle', media: img('yak', 'A black yak with yellow horns and a red and blue mantle.') },
  ],
};

export const about = {
  headline: 'About',
  portrait: img('gorilla', 'A cobalt, silver and gold gorilla on a black rock, holding a golden hexagon.'),
  bio: [
    'LO Origins is a sculpture studio that turns animals into faceted, gem-coloured objects. Every piece starts as a low-poly drawing and ends as a lacquered, gilded figure on a hand-split base.',
    'Each base is lit from beneath and carries the LO hexagon, our mark of origin.',
  ],
  clients: ['Private collectors', 'Hotels', 'Corporate gifts', 'Award trophies', 'Gallery shows'],
  awards: ['24 works in Vol. 01', 'Made to order', 'Signed and numbered'],
  contactHeadline: 'Commission your origin story.',
  contactText:
    'Tell us about the animal, the occasion and where it will live. We reply to every enquiry within two working days.',
  colophon: 'Set in Instrument Serif and Inter Tight. Bound in code, printed on screen. ',
};
