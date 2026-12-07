/* Accessible alternative: the whole book as one plain, scrollable document. */
import { useEffect, useRef } from 'react';
import { about, intro, plates, projects, site, type Media } from './content';
import { SPREADS } from './spreads/Spreads';

const spreadOf = (id: string) => SPREADS.findIndex((s) => s.id === id) + 1;

const alt = (m?: Media) => m?.alt;

export function ReadingView({ onClose, onJump }: { onClose: () => void; onJump: (spread: number) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    d.showModal();
    const restore = document.activeElement as HTMLElement | null;
    const onCancel = (e: Event) => (e.preventDefault(), onClose());
    d.addEventListener('cancel', onCancel);
    return () => {
      d.removeEventListener('cancel', onCancel);
      restore?.focus?.();
    };
  }, [onClose]);

  return (
    <dialog ref={ref} id="reader" className="reader" aria-labelledby="reader-title">
      <div className="reader__bar">
        <span>Text version</span>
        <button type="button" className="ctrl ctrl--text" onClick={onClose} autoFocus>
          Back to the book
        </button>
      </div>
      <article className="reader__body">
        <header>
          <p className="eyebrow">{intro.label}</p>
          <h1 id="reader-title" className="display">
            {site.name} — Selected Works
          </h1>
          <p className="lede lede--dark">{intro.text}</p>
          <p className="small">
            {site.role} · {site.location}
          </p>
        </header>

        <nav aria-label="Contents">
          <h2 className="display">Contents</h2>
          <ol>
            {projects.map((p, i) => (
              <li key={p.title}>
                <a href={`#r-${i}`}>
                  {p.title} — {p.kicker}
                </a>
              </li>
            ))}
            <li>
              <a href="#r-plates">Plates — more from Wildlife and Kintsugi</a>
            </li>
            <li>
              <a href="#r-about">About &amp; commissions</a>
            </li>
          </ol>
        </nav>

        {projects.map((p, i) => (
          <section key={p.title} id={`r-${i}`} aria-labelledby={`r-${i}-h`}>
            <p className="eyebrow">
              {String(i + 1).padStart(2, '0')} · {p.kicker} · {p.year}
            </p>
            <h2 id={`r-${i}-h`} className="display">
              {p.title}: {p.headline}
            </h2>
            <p className="lede lede--dark">{p.summary}</p>
            {p.body.map((b) => (
              <p key={b}>{b}</p>
            ))}
            {p.quote && (
              <blockquote>
                <p>“{p.quote.text}”</p>
                <cite>— {p.quote.by}</cite>
              </blockquote>
            )}
            <ul className="reader__stats">
              {p.stats.map((s) => (
                <li key={s.label}>
                  <strong>{s.value}</strong> {s.label}
                </li>
              ))}
            </ul>
            <p className="small">
              Series: {p.client}. Materials: {p.role}. Images: {[alt(p.media.hero), alt(p.media.secondary)].filter(Boolean).join(' ')}
            </p>
            <p>
              <a href={p.link.href} target="_blank" rel="noopener noreferrer">
                {p.link.label} (opens in a new tab)
              </a>{' '}
              ·{' '}
              <button type="button" className="linklike" onClick={() => onJump(spreadOf(`p${i}`))}>
                Show this spread in the book
              </button>
            </p>
          </section>
        ))}

        <section id="r-plates" aria-labelledby="r-plates-h">
          <h2 id="r-plates-h" className="display">
            Plates
          </h2>
          <ol>
            {[...plates.wildlife, ...plates.kintsugi].map((p) => (
              <li key={p.title}>
                <strong>{p.title}</strong> — {p.note}. {p.media.alt}
              </li>
            ))}
          </ol>
          <p>
            <button type="button" className="linklike" onClick={() => onJump(spreadOf('plates'))}>
              Show the plates in the book
            </button>
          </p>
        </section>

        <section id="r-about" aria-labelledby="r-about-h">
          <h2 id="r-about-h" className="display">
            About &amp; commissions
          </h2>
          {about.bio.map((b) => (
            <p key={b}>{b}</p>
          ))}
          <p className="small">Made for: {about.clients.join(', ')}.</p>
          <p className="small">{about.awards.join(', ')}.</p>
          <h3 className="display">{about.contactHeadline}</h3>
          <p>{about.contactText}</p>
          <p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <ul>
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="small">{site.availability}</p>
        </section>
      </article>
    </dialog>
  );
}
