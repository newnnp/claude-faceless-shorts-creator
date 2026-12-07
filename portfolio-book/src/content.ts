/* =============================================================================
   CONTENT — edit everything about the portfolio here.
   -----------------------------------------------------------------------------
   • Text, links and project data live in this one file.
   • Images: every `media` field accepts either a built-in artwork
       { type: 'art', art: 'synth', alt: '…' }
     or your own picture (put files in /public/images):
       { type: 'image', src: 'images/my-shot.jpg', alt: '…' }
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

export const site = {
  name: 'Your Name',
  wordmark: 'yourname',
  role: 'Independent designer & art director',
  location: 'Lisbon — working worldwide',
  email: 'hello@yourname.com',
  availability: 'Booking projects from March 2027',
  years: '2019 — 2026',
  socials: [
    { label: 'Instagram', href: 'https://instagram.com/' },
    { label: 'Are.na', href: 'https://www.are.na/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'Read.cv', href: 'https://read.cv/' },
  ] as Link[],
};

export const intro = {
  label: 'Selected Works, Vol. 07',
  headline: ['Quiet objects,', 'loud ideas.'],
  text:
    'I design products, identities and printed matter for companies that care how things feel in the hand. This book collects four recent projects — what the brief was, what we made, and what changed because of it.',
  meta: [
    { label: 'Practice', value: 'Product · Identity · Editorial' },
    { label: 'Based in', value: 'Lisbon, PT' },
    { label: 'Since', value: '2014' },
  ],
  howTo:
    'Click a page edge, drag a corner, swipe, or use the ← → keys to turn pages. Esc closes the book.',
};

export const projects: Project[] = [
  {
    title: 'Halcyon',
    kicker: 'Product launch',
    client: 'Halcyon Instruments',
    year: '2026',
    role: 'Art direction, web, 3D',
    headline: 'A piece of art. A piece of engineering.',
    summary:
      'Launch site and campaign for the H-1, a desktop synthesizer milled from a single block of alloy.',
    body: [
      'The H-1 is built like a watch, so we built the launch like one: every section is a close-up, every interaction a click of a detent.',
      'Real-time renders let visitors turn the instrument over, open the chassis and play each module.',
    ],
    stats: [
      { value: '6.2M', label: 'launch-week views' },
      { value: '41%', label: 'pre-order conversion' },
    ],
    link: { label: 'View case study', href: 'https://example.com/halcyon' },
    media: {
      hero: { type: 'art', art: 'synth', alt: 'A brass-and-graphite desktop synthesizer lit from above on black.' },
      secondary: { type: 'art', art: 'device', alt: 'A glowing blue control surface with a grid of module icons.' },
    },
    extra: {
      callout: 'Micro-forged alloy frame',
      rightHeadline: 'built to suit your hands',
      rightText:
        'Sixteen modules, one surface. The interface rearranges itself around the patch you are playing.',
    },
  },
  {
    title: 'Northwind Atlas',
    kicker: 'Identity system',
    client: 'Northwind Atlas',
    year: '2025',
    role: 'Identity, type, motion',
    headline: 'A compass for a company that maps the sea.',
    summary:
      'A complete identity for an ocean-mapping nonprofit — a drawn N that becomes a bearing, a grid, and a typeface.',
    body: [
      'Every surface of the system is generated from a single bearing angle, so the mark can point to wherever the work is happening that week.',
      'Delivered as a living toolkit: 1 custom typeface, 212 icons and a chart library used across 14 research vessels.',
    ],
    stats: [
      { value: '14', label: 'ships wearing it' },
      { value: '212', label: 'drawn icons' },
      { value: '1', label: 'typeface' },
    ],
    link: { label: 'See the system', href: 'https://example.com/northwind' },
    media: {
      hero: { type: 'art', art: 'atlas', alt: 'Identity poster: a large drawn letter N on a cobalt chart grid with compass arcs.' },
    },
  },
  {
    title: 'Field Notes',
    kicker: 'Editorial platform',
    client: 'Field Notes Quarterly',
    year: '2025',
    role: 'Editorial design, CMS',
    headline: 'Slow journalism, built for fast phones.',
    summary:
      'A publishing system for a long-form travel quarterly, designed so that the print and screen editions are set from the same grid.',
    body: [
      'Writers file once; the layout engine sets the story for paper, tablet and phone, keeping the print edition’s rhythm of image, pause and text.',
      'Average reading time doubled in the first season — the opposite of what the industry told us to expect.',
    ],
    stats: [
      { value: '2×', label: 'time on story' },
      { value: '38', label: 'issues set' },
      { value: '0', label: 'pop-ups' },
    ],
    quote: {
      text: 'It is the first website that reads like our magazine smells.',
      by: 'Editor-in-chief, Field Notes',
    },
    link: { label: 'Read an issue', href: 'https://example.com/field-notes' },
    media: {
      hero: { type: 'art', art: 'landscape', alt: 'Dawn over layered blue mountains, a single figure on the ridge.' },
    },
  },
  {
    title: 'Orbit',
    kicker: 'Mobile banking',
    client: 'Orbit Bank',
    year: '2024',
    role: 'Product design lead',
    headline: 'Money, without the noise.',
    summary:
      'A calmer banking app: one timeline, one balance, and notifications only when something actually needs you.',
    body: [
      'We removed eleven tabs and replaced them with a single timeline that answers the only question people open a bank app to ask: am I okay?',
    ],
    stats: [
      { value: '4.8', label: 'App Store rating' },
      { value: '−38%', label: 'support tickets' },
      { value: '1.2M', label: 'monthly users' },
    ],
    link: { label: 'Open the prototype', href: 'https://example.com/orbit' },
    media: {
      hero: { type: 'art', art: 'phones', alt: 'Two phones showing a minimal banking timeline and a balance screen.' },
    },
  },
];

export const about = {
  headline: 'About',
  portrait: { type: 'art', art: 'portrait', alt: 'Portrait of the designer, in shadow.' } as Media,
  bio: [
    'I am an independent designer and art director. Before going solo I led design at two studios and one start-up that you have probably never heard of, but whose app you might have used.',
    'I work best with small teams who want to make one thing very well.',
  ],
  clients: ['Halcyon', 'Northwind', 'Field Notes', 'Orbit', 'Atelier Sud', 'Common Hours', 'Lumen Audio', 'Parallel Press'],
  awards: ['Type award, 2025', 'Site of the Day ×6', 'Young designer prize, 2022'],
  contactHeadline: 'Let’s make something worth keeping.',
  contactText: 'Tell me about the thing you are making. I reply to every message within two working days.',
  colophon: 'Set in Instrument Serif and Inter Tight. Bound in code, printed on screen. ',
};
