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
    'LO Origins makes animals out of facets: ivory, obsidian and gold, each one set on a block of split black stone that carries the LO hexagon. This volume is a short edit, ten works in three chapters, from the wild to the cracks mended in gold to the trophies made for a moment.',
  meta: [
    { label: 'Palette', value: 'Ivory · Graphite · Gold' },
    { label: 'Mark', value: 'The LO hexagon' },
    { label: 'Works', value: '10 in this volume' },
  ],
  howTo:
    'Click a page edge, drag a corner, swipe, or use the ← → keys to turn pages. Click a plate to see it large. Esc closes the book.',
};

/** The three chapters, in book order. Their spreads live in src/spreads/Spreads.tsx. */
export const projects: Project[] = [
  {
    title: 'Snow Leopard',
    kicker: 'Wildlife',
    client: 'Wildlife',
    year: '2026',
    role: 'Ivory, graphite, gold',
    headline: 'The ghost of the mountain, on the move.',
    summary:
      'A snow leopard prowling a ledge of split black stone, head low and eyes fixed on something only it can see.',
    body: [
      'Cut from sharp, stone-like facets in ivory with graphite rosettes, the body stretches into one long line from nose to tail tip.',
      'Every paw and the full length of the tail rest on the rock, so the whole piece is made as a single solid form, with the LO hexagon set into the stone.',
    ],
    stats: [
      { value: '4', label: 'colours' },
      { value: '1', label: 'solid piece' },
      { value: '0', label: 'fragile parts' },
    ],
    link: { label: 'Enquire about this piece', href: 'mailto:hello@loorigins.com?subject=Snow%20Leopard' },
    media: {
      hero: img('snow-leopard-prowl', 'A faceted ivory snow leopard with graphite rosettes prowling along a split black stone ledge dusted with snow, a gold LO hexagon on the stone.'),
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
    title: 'Milestones',
    kicker: 'Trophies & commissions',
    client: 'Milestones',
    year: '2026',
    role: 'Bronze, stone, gold',
    headline: 'Made for a moment.',
    summary:
      'Trophies and commissioned pieces that mark a year, a win or a beginning: a dragon that keeps the time, and a snow leopard on a summit shaped like a cup.',
    body: [
      'The Dragon Clock coils a ruby-and-gold dragon around an Art Deco bronze tower with a working dial.',
      'Snow Leopard Summit stands the animal on a jagged peak that rises into the shape of a trophy, with the LO hexagon on its base.',
    ],
    stats: [
      { value: '1', label: 'of one, made to order' },
      { value: '∞', label: 'occasions' },
    ],
    link: { label: 'Commission a milestone', href: 'mailto:hello@loorigins.com?subject=Milestone%20commission' },
    media: {
      hero: img('dragon-clock', 'A ruby-and-gold dragon coiled around a bronze Art Deco clock tower, lit in red on black.'),
      secondary: img('snow-leopard-summit', 'A faceted ivory snow leopard standing on a jagged graphite peak that rises into a trophy shape, the LO Origins logo on its base.'),
    },
    extra: {
      callout: 'Ruby lacquer · brushed bronze',
      rightHeadline: 'a summit shaped like a trophy',
    },
  },
];

/** The Plates index: more works from two of the chapters. */
export const plates: { wildlife: Plate[]; kintsugi: Plate[] } = {
  wildlife: [
    { title: 'Ember Ibex', note: 'Red lacquer, gold', media: img('ibex-ember', 'A red-and-gold ibex standing on a black rock.') },
    { title: 'Arowana', note: 'Red and gold, sapphire wave', media: img('arowana', 'A red-and-gold arowana leaping from a blue faceted wave.') },
    { title: 'Hornbill', note: 'Black, orange casque', media: img('hornbill', 'A black hornbill with a red and yellow casque on a branch.') },
  ],
  kintsugi: [
    { title: 'Obsidian Ram', note: 'Black glass, red horns', media: img('ram-obsidian', 'A black faceted ram with red-and-gold horns.') },
    { title: 'Pangolin', note: 'Black and gold scales', media: img('pangolin', 'A standing pangolin with black and gold scales.') },
  ],
};

export const about = {
  headline: 'About',
  portrait: img('monkey-tree', 'A small monkey climbing a bronze tree that grows out of a clock tower, golden leaves at the top.'),
  bio: [
    'LO Origins is a sculpture studio that turns animals into faceted, gem-coloured objects. Every piece starts as a low-poly drawing and ends as a faceted figure on a split stone base.',
    'Each base carries the LO hexagon, our mark of origin.',
  ],
  clients: ['Private collectors', 'Hotels', 'Corporate gifts', 'Award trophies', 'Gallery shows'],
  awards: ['10 works in Vol. 01', 'Made to order', 'Signed and numbered'],
  contactHeadline: 'Commission your origin story.',
  contactText:
    'Tell us about the animal, the occasion and where it will live. We reply to every enquiry within two working days.',
  colophon: 'Set in Instrument Serif and Inter Tight. Bound in code, printed on screen. ',
};
