import { createContext, useContext, type CSSProperties, type ReactNode } from 'react';
import { ART } from '../art/Art';
import type { Media as MediaT, Plate } from '../content';

/** Lets page content navigate the book (contents list) and open a plate large. */
export const NavContext = createContext<{ goToSpread: (spread: number) => void; openPlate: (plate: Plate) => void }>({
  goToSpread: () => {},
  openPlate: () => {},
});
export const useNav = () => useContext(NavContext);

export type Tone = 'black' | 'cream' | 'blue';
export type Side = 'left' | 'right';

/** One printed page. `side` controls the gutter shading and folio position. */
export function Page({
  tone,
  side,
  folio,
  running,
  bleed = false,
  className = '',
  children,
}: {
  tone: Tone;
  side: Side;
  folio?: string;
  running?: string;
  bleed?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`page page--${tone} page--${side} ${bleed ? 'page--bleed' : ''} ${className}`}>
      <div className="page__inner">{children}</div>
      {(folio || running) && (
        <div className="folio" aria-hidden>
          {side === 'left' ? (
            <>
              <span>{folio}</span>
              <span>{running}</span>
            </>
          ) : (
            <>
              <span>{running}</span>
              <span>{folio}</span>
            </>
          )}
        </div>
      )}
      <div className="page__gutter" aria-hidden />
    </div>
  );
}

/** Image or built-in artwork. `half` crops a 2-page-wide image to one page. */
export function Media({
  media,
  half,
  className = '',
  style,
}: {
  media: MediaT;
  half?: Side;
  className?: string;
  style?: CSSProperties;
}) {
  const inner =
    media.type === 'image' ? (
      <img src={media.src} alt={half === 'right' ? '' : media.alt} draggable={false} />
    ) : (
      (() => {
        const A = ART[media.art];
        return <A />;
      })()
    );
  return (
    <figure
      className={`media ${half ? `media--half media--${half}` : ''} ${className}`}
      style={style}
      role={media.type === 'art' && half !== 'right' ? 'img' : undefined}
      aria-label={media.type === 'art' && half !== 'right' ? media.alt : undefined}
    >
      <div className="media__frame">{inner}</div>
    </figure>
  );
}

export function ExtLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  const external = /^https?:/.test(href);
  return (
    <a
      className={`ext ${className}`}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      {external && <span aria-hidden> ↗</span>}
    </a>
  );
}

export function Meta({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="meta">
      {items.map((m) => (
        <div key={m.label}>
          <dt>{m.label}</dt>
          <dd>{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}
