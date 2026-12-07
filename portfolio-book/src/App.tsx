import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Book, type BookHandle, type LeafDef } from './book/Book';
import { site, type Plate } from './content';
import { Cup, Pencil } from './scene/Props';
import { grainTexture, woodTexture } from './scene/textures';
import { NavContext } from './spreads/kit';
import { Cover, EndPage, SPREADS, Verso } from './spreads/Spreads';
import { ReadingView } from './ReadingView';
import { Lightbox } from './Lightbox';

type Mode = 'spread' | 'single';

function useLayoutSize() {
  const calc = () => {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const mode: Mode = vw < 900 || vw / vh < 1.05 ? 'single' : 'spread';
    if (mode === 'spread') {
      const availH = vh - 170;
      const availW = vw - 160;
      const pageH = Math.floor(Math.min(availH * 0.94, availW / 2 / 0.78, 820));
      return { mode, pageH, pageW: Math.floor(pageH * 0.78), tilt: 16 };
    }
    const pageW = Math.floor(Math.min(vw - 36, 520));
    const pageH = Math.floor(Math.min(vh - 150, pageW * 1.5));
    return { mode, pageW, pageH, tilt: 4 };
  };
  const [size, setSize] = useState(calc);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setSize(calc()));
    };
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return size;
}

function useReducedMotion() {
  const q = '(prefers-reduced-motion: reduce)';
  const [r, setR] = useState(() => window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setR(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return r;
}

/* position ↔ spread mapping.
   spread mode: position = spread number (0 = closed, 1–N).
   single mode: position = page number (0 = closed, 1–2N pages, 2N+1 = end). */
const N_SPREADS = SPREADS.length;
const toSpread = (mode: Mode, pos: number) =>
  mode === 'spread' ? pos : pos === 0 ? 0 : Math.min(N_SPREADS, Math.ceil(pos / 2));
const fromSpread = (mode: Mode, s: number) => (mode === 'spread' ? s : s === 0 ? 0 : s * 2 - 1);

export default function App() {
  const { mode, pageW, pageH, tilt } = useLayoutSize();
  const reduced = useReducedMotion();
  const book = useRef<BookHandle>(null);
  const [pos, setPos] = useState(0);
  const [reader, setReader] = useState(false);
  const [plate, setPlate] = useState<Plate | null>(null);
  const lastMode = useRef(mode);
  const [initial, setInitial] = useState(0);

  const textures = useMemo(() => ({ wood: woodTexture(), grain: grainTexture() }), []);

  // keep the reader's place when switching between spread and single-page mode
  if (lastMode.current !== mode) {
    const s = toSpread(lastMode.current, pos);
    const np = fromSpread(mode, s);
    lastMode.current = mode;
    setInitial(np);
    setPos(np);
  }

  const leaves: LeafDef[] = useMemo(() => {
    if (mode === 'spread') {
      return [
        { key: 'cover', cover: true, front: <Cover />, back: SPREADS[0].left },
        ...SPREADS.slice(0, -1).map((s, i) => ({ key: `leaf-${i + 1}`, front: s.right, back: SPREADS[i + 1].left })),
      ];
    }
    const pages = SPREADS.flatMap((s) => [s.left, s.right]);
    return [
      { key: 'cover', cover: true, front: <Cover />, back: <Verso tone="black" /> },
      ...pages.map((p, i) => ({ key: `page-${i + 1}`, front: p, back: <Verso tone={i % 2 ? 'cream' : 'black'} /> })),
    ];
  }, [mode]);
  const base = mode === 'spread' ? SPREADS[N_SPREADS - 1].right : <EndPage />;
  const maxPos = leaves.length;

  const goToSpread = useCallback((s: number) => book.current?.goTo(fromSpread(lastMode.current, s)), []);
  const nav = useMemo(() => ({ goToSpread, openPlate: setPlate }), [goToSpread]);

  // keyboard
  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      if (reader || plate || e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const b = book.current;
      if (!b) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') (e.preventDefault(), b.next());
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') (e.preventDefault(), b.prev());
      else if (e.key === 'Escape' || e.key === 'Home') b.goTo(0);
      else if (e.key === 'End') b.goTo(maxPos);
    };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, [reader, plate, maxPos]);

  const spreadNo = toSpread(mode, pos);
  const label =
    pos === 0
      ? 'Cover'
      : mode === 'single' && pos === maxPos
        ? 'End'
        : `${SPREADS[spreadNo - 1].title}${mode === 'single' ? (pos % 2 ? ' · left page' : ' · right page') : ''}`;
  const counter =
    mode === 'spread' ? `${String(spreadNo).padStart(2, '0')} / ${String(N_SPREADS).padStart(2, '0')}` : `${String(pos).padStart(2, '0')} / ${String(maxPos - 1).padStart(2, '0')}`;

  return (
    <NavContext.Provider value={nav}>
      <div
        className={`app app--${mode} ${reduced ? 'is-reduced' : ''}`}
        style={{ ['--grain' as string]: `url(${textures.grain})` }}
      >
        <a className="skip" href="#reader" onClick={(e) => (e.preventDefault(), setReader(true))}>
          Skip to the text version
        </a>

        <header className="topbar">
          <a className="wordmark" href="#" onClick={(e) => (e.preventDefault(), book.current?.goTo(0))} aria-label={`${site.name} — back to cover`}>
            <span className="wordmark__dot" aria-hidden />
            {site.wordmark}
          </a>
          <button type="button" className="cta" onClick={() => goToSpread(N_SPREADS)}>
            Get in touch
          </button>
        </header>

        <main className="stage" aria-label="Portfolio book" aria-roledescription="book">
          <div className="scene" style={{ transform: `rotateX(${tilt}deg)` }}>
            <div className="desk" style={{ backgroundImage: `url(${textures.wood})` }} />
            {mode === 'spread' ? (
              <>
                <Cup style={{ width: Math.round(pageW * 0.46), right: '-1.5%', top: '2%', transform: 'translateZ(30px)' }} />
                <Pencil style={{ height: Math.round(pageH * 0.62), left: '5.5%', top: '30%', transform: 'rotate(-14deg)' }} />
              </>
            ) : (
              <Cup style={{ width: 170, right: -64, top: -64, transform: 'translateZ(30px)' }} />
            )}
            <Book
              key={mode}
              ref={book}
              leaves={leaves}
              base={base}
              mode={mode}
              pageW={pageW}
              pageH={pageH}
              initial={initial}
              reducedMotion={reduced}
              onChange={setPos}
            />
          </div>
          <div className="light" aria-hidden />
        </main>

        <nav className="controls" aria-label="Book controls">
          <button type="button" className="ctrl" onClick={() => book.current?.prev()} disabled={pos === 0} aria-label="Previous page">
            ←
          </button>
          <div className="ctrl__status">
            <span className="ctrl__count">{counter}</span>
            <span className="ctrl__label">{label}</span>
          </div>
          <button type="button" className="ctrl" onClick={() => book.current?.next()} disabled={pos === maxPos} aria-label="Next page">
            →
          </button>
          <span className="ctrl__sep" aria-hidden />
          <button type="button" className="ctrl ctrl--text" onClick={() => book.current?.goTo(0)} disabled={pos === 0}>
            Close book
          </button>
          <button type="button" className="ctrl ctrl--text" onClick={() => setReader(true)}>
            Text view
          </button>
        </nav>

        <p className="sr-only" aria-live="polite">
          {pos === 0 ? 'Book closed.' : `${label}. ${counter.replace(' / ', ' of ')}.`}
        </p>

        {plate && <Lightbox plate={plate} onClose={() => setPlate(null)} />}
        {reader && <ReadingView onClose={() => setReader(false)} onJump={(s) => (setReader(false), goToSpread(s))} />}
      </div>
    </NavContext.Provider>
  );
}
