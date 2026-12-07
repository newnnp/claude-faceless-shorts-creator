/* The double-page spreads. Each spread is art-directed on its own;
   all words and images come from ../content.ts. */
import type { ReactNode } from 'react';
import { about, intro, plates, projects, site, type Plate } from '../content';
import { ExtLink, Media, Meta, Page, useNav } from './kit';

export interface SpreadDef {
  id: string;
  title: string;
  left: ReactNode;
  right: ReactNode;
}

const folio = (spread: number, side: 'left' | 'right') =>
  String(spread * 2 + (side === 'right' ? 1 : 0)).padStart(2, '0');

/* ---------- 1 · Introduction ---------------------------------------------- */
function IntroLeft() {
  return (
    <Page tone="black" side="left" folio={folio(1, 'left')} running={site.name}>
      <div className="intro-l">
        <p className="eyebrow">{intro.label}</p>
        <h1 className="intro-l__title display">
          {intro.headline[0]}
          <br />
          <em>{intro.headline[1]}</em>
        </h1>
        <p className="lede">{intro.text}</p>
        <Meta items={intro.meta} />
      </div>
    </Page>
  );
}

function IntroRight() {
  const { goToSpread } = useNav();
  const entries = [
    { n: '01', title: projects[0].title, kicker: projects[0].kicker, spread: 2 },
    { n: '02', title: projects[1].title, kicker: projects[1].kicker, spread: 3 },
    { n: '03', title: 'Plates', kicker: 'More from Wildlife and Kintsugi', spread: 4 },
    { n: '04', title: projects[2].title, kicker: projects[2].kicker, spread: 5 },
    { n: '05', title: 'About & commissions', kicker: 'The studio behind the mark', spread: 6 },
  ];
  return (
    <Page tone="cream" side="right" folio={folio(1, 'right')} running="Contents">
      <div className="intro-r">
        <h2 className="intro-r__title display">Contents</h2>
        <ol className="toc">
          {entries.map((e) => (
            <li key={e.n}>
              <button type="button" className="toc__item" data-no-turn onClick={() => goToSpread(e.spread)}>
                <span className="toc__n">{e.n}</span>
                <span className="toc__t">
                  {e.title}
                  <small>{e.kicker}</small>
                </span>
                <span className="toc__p">p.{folio(e.spread, 'left')}</span>
              </button>
            </li>
          ))}
        </ol>
        <p className="howto">{intro.howTo}</p>
      </div>
    </Page>
  );
}

/* ---------- 5 · Milestones: dark product spread ----------------------------- */
function P1Left() {
  const p = projects[2];
  return (
    <Page tone="black" side="left" folio={folio(5, 'left')} running={`04 — ${p.title}`}>
      <div className="p1l">
        <h2 className="p1l__title">
          {p.headline
            .toUpperCase()
            .split(/(?<=\.)\s+/)
            .map((line) => (
              <span key={line}>{line}</span>
            ))}
        </h2>
        <Media media={p.media.hero} className="p1l__img" />
        <p className="p1l__callout">{p.extra?.callout}</p>
        <div className="p1l__foot">
          <p className="small">{p.summary}</p>
        </div>
      </div>
    </Page>
  );
}

function P1Right() {
  const p = projects[2];
  return (
    <Page tone="black" side="right" folio={folio(5, 'right')} running={p.kicker}>
      <div className="p1r">
        <div className="p1r__top">
          <p className="small">{p.body[0]}</p>
          <p className="small">{p.body[1]}</p>
        </div>
        <h3 className="p1r__title">{p.extra?.rightHeadline}</h3>
        <Media media={p.media.secondary!} className="p1r__img" />
        <div className="p1r__foot">
          <Meta
            items={[
              { label: 'Series', value: p.client },
              { label: 'Year', value: p.year },
              { label: 'Materials', value: p.role },
            ]}
          />
          <div className="p1r__stats">
            {p.stats.map((s) => (
              <p key={s.label}>
                <strong>{s.value}</strong> {s.label}
              </p>
            ))}
          </div>
          <ExtLink href={p.link.href} className="btn-link btn-link--blue">
            {p.link.label}
          </ExtLink>
        </div>
      </div>
    </Page>
  );
}

/* ---------- 2 · Opening: Snow Leopard, full-bleed identity across the gutter ----------- */
function P2Left() {
  const p = projects[0];
  return (
    <Page tone="black" side="left" bleed folio={folio(2, 'left')} running={`01 — ${p.title}`}>
      <Media media={p.media.hero} half="left" className="fill p2-hero" />
      <div className="p2l">
        <span className="bignum display">01</span>
        <p className="eyebrow eyebrow--light">{p.kicker}</p>
      </div>
    </Page>
  );
}

function P2Right() {
  const p = projects[0];
  return (
    <Page tone="black" side="right" bleed folio={folio(2, 'right')} running={p.client}>
      <div className="p2r">
        <Media media={p.media.hero} half="right" className="p2r__img p2-hero" />
        <div className="p2r__text">
          <h2 className="p2r__title display">{p.headline}</h2>
          <div className="cols">
            <p className="small">{p.body[0]}</p>
            <p className="small">{p.body[1]}</p>
          </div>
          <div className="p2r__row">
            {p.stats.map((s) => (
              <div key={s.label} className="stat">
                <span className="stat__v display">{s.value}</span>
                <span className="stat__l">{s.label}</span>
              </div>
            ))}
            <ExtLink href={p.link.href} className="btn-link btn-link--light">
              {p.link.label}
            </ExtLink>
          </div>
        </div>
      </div>
    </Page>
  );
}

/* ---------- 3 · Kintsugi: editorial text page + photograph -------------- */
function P3Left() {
  const p = projects[1];
  return (
    <Page tone="cream" side="left" folio={folio(3, 'left')} running={`02 — ${p.title}`}>
      <div className="p3l">
        <div className="p3l__head">
          <span className="p3l__num display">02</span>
          <div>
            <p className="eyebrow">
              {p.kicker} · {p.year}
            </p>
            <h2 className="p3l__title display">{p.headline}</h2>
          </div>
        </div>
        {p.quote && (
          <blockquote className="pull">
            <p className="display">“{p.quote.text}”</p>
            <cite>— {p.quote.by}</cite>
          </blockquote>
        )}
        <div className="cols cols--rule">
          <p className="small dropcap">{p.body[0]}</p>
          <p className="small">{p.body[1]}</p>
        </div>
        <div className="p3l__stats">
          {p.stats.map((s) => (
            <div key={s.label} className="stat">
              <span className="stat__v display">{s.value}</span>
              <span className="stat__l">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </Page>
  );
}

function P3Right() {
  const p = projects[1];
  return (
    <Page tone="black" side="right" bleed folio={folio(3, 'right')} running={p.client}>
      <Media media={p.media.hero} className="fill p3r__img" />
      <div className="p3r__caption">
        <p>
          <em className="display">Fig. 2</em> — {p.summary}
        </p>
        <ExtLink href={p.link.href} className="btn-link btn-link--light">
          {p.link.label}
        </ExtLink>
      </div>
    </Page>
  );
}

/* ---------- 4 · Plates: more works from two chapters --------------------------------- */
function PlateGrid({ items, start }: { items: Plate[]; start: number }) {
  const { openPlate } = useNav();
  return (
    <ol className={`plates plates--n${items.length}`} start={start}>
      {items.map((p, i) => (
        <li key={p.title}>
          <button type="button" className="plate" data-no-turn onClick={() => openPlate(p)} aria-label={`${p.title}, view large`}>
            <Media media={p.media} className="plate__img" />
            <span className="plate__cap">
              <span className="plate__n">{String(start + i).padStart(2, '0')}</span> {p.title}
            </span>
          </button>
        </li>
      ))}
    </ol>
  );
}

function PlatesLeft() {
  return (
    <Page tone="black" side="left" folio={folio(4, 'left')} running="03 — Plates · Wildlife">
      <div className="plates-page">
        <header className="plates-page__head">
          <h2 className="plates-page__title display">
            Plates <em>I–III</em>
          </h2>
          <p className="eyebrow">Wildlife</p>
        </header>
        <PlateGrid items={plates.wildlife} start={1} />
      </div>
    </Page>
  );
}

function PlatesRight() {
  return (
    <Page tone="black" side="right" folio={folio(4, 'right')} running="Plates · Kintsugi">
      <div className="plates-page">
        <header className="plates-page__head">
          <h2 className="plates-page__title display">
            Plates <em>IV–V</em>
          </h2>
          <p className="eyebrow">Kintsugi</p>
        </header>
        <PlateGrid items={plates.kintsugi} start={4} />
      </div>
    </Page>
  );
}

/* ---------- 6 · About & contact ------------------------------------------- */
function AboutLeft() {
  return (
    <Page tone="black" side="left" folio={folio(6, 'left')} running={about.headline}>
      <div className="abl">
        <Media media={about.portrait} className="abl__img" />
        <div className="abl__text">
          <h2 className="abl__title display">
            {site.name}
            <em>, {site.role.toLowerCase()}.</em>
          </h2>
          {about.bio.map((b) => (
            <p key={b} className="small">
              {b}
            </p>
          ))}
          <div className="abl__lists">
            <div>
              <p className="eyebrow">Made for</p>
              <p className="small muted">{about.clients.join(' · ')}</p>
            </div>
            <div>
              <p className="eyebrow">Every piece</p>
              <p className="small muted">{about.awards.join(' · ')}</p>
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
}

function AboutRight() {
  return (
    <Page tone="cream" side="right" folio={folio(6, 'right')} running="Commissions">
      <div className="abr">
        <h2 className="abr__title display">{about.contactHeadline}</h2>
        <p className="lede lede--dark">{about.contactText}</p>
        <a className="abr__mail display" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <a className="btn-link btn-link--blue abr__btn" href={`mailto:${site.email}?subject=New%20project`}>
          Start a commission →
        </a>
        <ul className="abr__socials">
          {site.socials.map((s) => (
            <li key={s.label}>
              <ExtLink href={s.href}>{s.label}</ExtLink>
            </li>
          ))}
        </ul>
        <div className="abr__foot">
          <p className="small">
            <span className="dot" aria-hidden /> {site.availability}
          </p>
          <p className="colophon">{about.colophon}</p>
        </div>
      </div>
    </Page>
  );
}

export const SPREADS: SpreadDef[] = [
  { id: 'intro', title: 'Introduction', left: <IntroLeft />, right: <IntroRight /> },
  { id: 'p0', title: projects[0].title, left: <P2Left />, right: <P2Right /> },
  { id: 'p1', title: projects[1].title, left: <P3Left />, right: <P3Right /> },
  { id: 'plates', title: 'Plates', left: <PlatesLeft />, right: <PlatesRight /> },
  { id: 'p2', title: projects[2].title, left: <P1Left />, right: <P1Right /> },
  { id: 'about', title: 'About & commissions', left: <AboutLeft />, right: <AboutRight /> },
];

/* ---------- Covers & endpapers -------------------------------------------- */
export function Cover() {
  return (
    <div className="cover">
      <div className="cover__hinge" aria-hidden />
      <div className="cover__body">
        <p className="cover__vol">Vol. 01</p>
        <LoMark className="cover__mark" />
        <h1 className="cover__title">
          <span className="display">{site.name}</span>
          <span className="cover__dash" aria-hidden>
            —
          </span>
          <em className="display">Selected Works</em>
        </h1>
        <p className="cover__years">{site.years}</p>
        <span className="cover__rule" aria-hidden />
        <p className="cover__hint">Click to open</p>
      </div>
    </div>
  );
}

/** Blank back of a page (single-page mode only). */
export function Verso({ tone }: { tone: 'black' | 'cream' | 'blue' }) {
  return (
    <div className={`page page--${tone} page--left page--verso`} aria-hidden>
      <div className="page__gutter" />
    </div>
  );
}

export function EndPage() {
  return (
    <div className="page page--black page--right page--end">
      <div className="page__inner end">
        <p className="display end__mark">Fin.</p>
        <p className="small muted">Thank you for reading. Close the book with Esc, or start again.</p>
      </div>
      <div className="page__gutter" aria-hidden />
    </div>
  );
}

/** The LO hexagon, drawn as a single gold line. */
export function LoMark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 112" aria-hidden>
      <g fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="miter">
        <path d="M50 4 94 29v54L50 108 6 83V29z" />
        <path d="M30 36v42h18" />
        <path d="M54 36h8a16 21 0 0 1 0 42h-8z" />
      </g>
    </svg>
  );
}
