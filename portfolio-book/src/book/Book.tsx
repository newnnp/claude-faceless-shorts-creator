/* A 3D hardcover book with real page turns.
   ---------------------------------------------------------------------------
   Geometry: every "leaf" is a sheet hinged on the spine. Its front face is a
   right-hand page, its back face the next left-hand page. A leaf is turned by
   rotating it 0 → −180° around the spine (rotateY), so pages visibly cross the
   gutter. While a paper leaf turns it is re-rendered as a chain of hinged
   strips whose relative angles bend it into a curl; each strip is shaded from
   its world angle, and a cast shadow is drawn on the pages underneath.
   Stacking uses real depth (translateZ per leaf), so no z-index juggling.
   Hard covers turn rigidly. Only one turn can run at a time. */
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

export interface LeafDef {
  key: string;
  front: ReactNode;
  back: ReactNode;
  cover?: boolean;
}

export interface BookHandle {
  next(): void;
  prev(): void;
  goTo(pos: number): void;
  isBusy(): boolean;
}

interface Props {
  leaves: LeafDef[];
  base: ReactNode;
  mode: 'spread' | 'single';
  pageW: number;
  pageH: number;
  initial: number;
  reducedMotion: boolean;
  onChange(pos: number): void;
}

interface Turn {
  leaves: number[];
  dir: 1 | -1;
  curl: boolean;
  manual: boolean;
}

const STRIPS = 9; // segments used to bend a turning page
const BEND = 58; // max curl in degrees (distributed over the strips)
const T = 5; // board thickness, px

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeInOut = (k: number) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const easeOut = (k: number) => 1 - Math.pow(1 - k, 3);
const rad = (d: number) => (d * Math.PI) / 180;
const shadeFor = (deg: number) => (1 - Math.abs(Math.cos(rad(deg)))) * 0.62;

// cumulative strip weights: near the spine flat, the free edge curls most
const W = (() => {
  const raw = Array.from({ length: STRIPS }, (_, k) => k);
  const sum = raw.reduce((a, b) => a + b, 0);
  const rel = raw.map((k) => k / sum);
  const cum: number[] = [];
  rel.reduce((acc, r, i) => ((cum[i] = acc + r), acc + r), 0);
  return { rel, cum };
})();

/** Sets the DOM `inert` flag (React 18 has no prop for it). */
function Inert({ off, className, style, children }: { off: boolean; className: string; style?: CSSProperties; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current as (HTMLDivElement & { inert?: boolean }) | null;
    if (el) el.inert = off;
  }, [off]);
  return (
    <div ref={ref} className={className} style={style} aria-hidden={off || undefined}>
      {children}
    </div>
  );
}

/** Recursive chain of hinged strips showing slices of the front and back page. */
function Strips({ k, sw, w, h, front, back }: { k: number; sw: number; w: number; h: number; front: ReactNode; back: ReactNode }) {
  return (
    <div className="strip" data-strip={k} style={{ left: k === 0 ? 0 : sw, width: sw, height: h }}>
      <div className="strip__face strip__face--front" style={{ width: sw + 1 }}>
        <div className="strip__content" style={{ left: -k * sw, width: w, height: h }}>
          {front}
        </div>
        <div className="shade" data-shade="f" />
      </div>
      <div className="strip__face strip__face--back" style={{ width: sw + 1, left: -1 }}>
        <div className="strip__content" style={{ left: -(STRIPS - 1 - k) * sw + 1, width: w, height: h }}>
          {back}
        </div>
        <div className="shade" data-shade="b" />
      </div>
      {k < STRIPS - 1 && <Strips k={k + 1} sw={sw} w={w} h={h} front={front} back={back} />}
    </div>
  );
}

export const Book = forwardRef<BookHandle, Props>(function Book(
  { leaves, base, mode, pageW, pageH, initial, reducedMotion, onChange },
  ref,
) {
  const N = leaves.length;
  const spread = mode === 'spread';
  const o = Math.round(clamp(pageW * 0.022, 6, 13)); // board overhang
  const d = spread ? 2.6 : 1.5; // per-leaf thickness
  const spineX = spread ? pageW : 0;
  const closedX = spread ? -pageW / 2 : 0;

  const [flipped, setFlipped] = useState(() => clamp(initial, 0, N));
  const [turn, setTurn] = useState<Turn | null>(null);
  const [fade, setFade] = useState(0);

  const flippedRef = useRef(flipped);
  flippedRef.current = flipped;
  const turnRef = useRef<Turn | null>(null);
  const pRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const readyRef = useRef(false);
  const bookRef = useRef<HTMLDivElement>(null);
  const leafEls = useRef<(HTMLDivElement | null)[]>([]);
  const castR = useRef<HTMLDivElement>(null);
  const castL = useRef<HTMLDivElement>(null);
  const shadowL = useRef<HTMLDivElement>(null);

  /* ---------- depth model ---------- */
  const zFor = useCallback(
    (i: number, isFlipped: boolean) => {
      if (i === 0) return isFlipped ? 0 : 0.6 + N * d;
      return isFlipped ? i * d : 0.6 + (N - i) * d;
    },
    [N, d],
  );
  const topRight = (fl: number, exclude: number[] = []) => {
    for (let i = Math.max(fl, 1); i < N; i++) if (!exclude.includes(i)) return zFor(i, false);
    return 0.3;
  };
  const topLeft = (fl: number, exclude: number[] = []) => {
    for (let i = fl - 1; i >= 1; i--) if (!exclude.includes(i)) return zFor(i, true);
    return 0.05;
  };
  const staticTransform = (i: number, fl: number) => {
    const isF = i < fl;
    return `translateZ(${zFor(i, isF)}px) rotateY(${isF ? -180 : 0}deg)`;
  };
  const bookX = (fl: number) => (fl === 0 ? closedX : 0);

  /* ---------- per-frame renderer ---------- */
  const apply = useCallback(
    (p: number) => {
      const t = turnRef.current;
      if (!t) return;
      const e = clamp(p);
      const fl = flippedRef.current;
      const a0 = t.dir > 0 ? 0 : -180;
      const a1 = t.dir > 0 ? -180 : 0;
      const baseAngle = a0 + (a1 - a0) * e;
      const sgn = t.dir > 0 ? -1 : 1;
      const bend = t.curl ? Math.min(BEND * Math.sin(Math.PI * e), 180 * (1 - e), 180 * e + 30) : 0;
      let edge = baseAngle;

      for (const i of t.leaves) {
        const el = leafEls.current[i];
        if (!el) continue;
        const z0 = zFor(i, t.dir < 0);
        const z1 = zFor(i, t.dir > 0);
        const lift = t.curl ? Math.sin(Math.PI * e) * 6 : 0;
        el.style.transform = `translateZ(${z0 + (z1 - z0) * e + lift}px) rotateY(${baseAngle}deg)`;

        if (t.curl) {
          const strips = el.querySelectorAll<HTMLDivElement>('[data-strip]');
          strips.forEach((s, k) => {
            if (k > 0) s.style.transform = `rotateY(${sgn * bend * W.rel[k]}deg)`;
            const phi = baseAngle + sgn * bend * W.cum[k];
            const op = String(shadeFor(phi) + (k / STRIPS) * 0.06 * Math.sin(Math.PI * e));
            const f = s.querySelector<HTMLDivElement>(':scope > .strip__face--front > .shade');
            const b = s.querySelector<HTMLDivElement>(':scope > .strip__face--back > .shade');
            if (f) f.style.opacity = op;
            if (b) b.style.opacity = op;
          });
          edge = baseAngle + sgn * bend;
        } else {
          el.querySelectorAll<HTMLDivElement>(':scope > .face > .shade').forEach((s) => {
            s.style.opacity = String(shadeFor(baseAngle));
          });
        }
      }

      // book slides to centre the closed cover
      if (t.leaves.includes(0) && bookRef.current) {
        const x = t.dir > 0 ? closedX * (1 - e) : closedX * e;
        bookRef.current.style.transform = `translateX(${x}px)`;
        if (shadowL.current) {
          const k = Math.max(0, (t.dir > 0 ? e : 1 - e) - 0.5) * 2;
          shadowL.current.style.opacity = String(k * k);
        }
      }

      // cast shadow on the stack under the moving page
      const proj = Math.cos(rad(edge)); // + over right page, − over left page
      const lifted = Math.sin(rad(Math.abs(baseAngle)));
      const startFl = fl; // stacks below exclude the moving leaves
      if (castR.current) {
        const w = proj > 0 ? proj * pageW + 40 * lifted : 0;
        castR.current.style.width = `${Math.min(w, pageW)}px`;
        castR.current.style.opacity = proj > 0 ? String(0.75 * lifted + 0.1) : '0';
        castR.current.style.transform = `translateZ(${topRight(startFl, t.leaves) + 0.25}px)`;
      }
      if (castL.current) {
        const w = proj < 0 ? -proj * pageW + 40 * lifted : 0;
        castL.current.style.width = `${Math.min(w, pageW)}px`;
        castL.current.style.opacity = proj < 0 ? String(0.75 * lifted + 0.1) : '0';
        castL.current.style.transform = `translateZ(${topLeft(startFl, t.leaves) + 0.25}px)`;
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [zFor, closedX, pageW, N],
  );

  const finish = useCallback(
    (completed: boolean) => {
      const t = turnRef.current;
      if (!t) return;
      apply(completed ? 1 : 0);
      const fl = flippedRef.current;
      const next = completed ? fl + t.dir * t.leaves.length : fl;
      [castR.current, castL.current].forEach((c) => c && (c.style.opacity = '0'));
      if (bookRef.current) bookRef.current.style.transform = `translateX(${bookX(next)}px)`;
      // settle leaves to their exact static pose before React swaps strips out
      t.leaves.forEach((i) => {
        const el = leafEls.current[i];
        if (el) el.style.transform = staticTransform(i, next);
      });
      turnRef.current = null;
      readyRef.current = false;
      rafRef.current = null;
      setTurn(null);
      setFlipped(next);
      if (next !== fl) onChange(next);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [apply, onChange],
  );

  const animateTo = useCallback(
    (target: number, duration: number, ease: (k: number) => number) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      const p0 = pRef.current;
      const start = performance.now();
      const step = (now: number) => {
        const k = clamp((now - start) / Math.max(duration, 1));
        pRef.current = p0 + (target - p0) * ease(k);
        apply(pRef.current);
        if (k < 1) rafRef.current = requestAnimationFrame(step);
        else finish(target === 1);
      };
      rafRef.current = requestAnimationFrame(step);
    },
    [apply, finish],
  );

  const startTurn = (t: Turn) => {
    if (turnRef.current) return false;
    turnRef.current = t;
    pRef.current = 0;
    readyRef.current = false;
    setTurn(t);
    return true;
  };

  // once the turning leaves are mounted in their animated form, start
  useLayoutEffect(() => {
    if (!turn) return;
    readyRef.current = true;
    apply(pRef.current);
    if (!turn.manual) {
      const dur = turn.leaves.includes(0) ? 1150 : turn.leaves.length > 1 ? 1100 : 950;
      animateTo(1, dur, easeInOut);
    }
  }, [turn, apply, animateTo]);

  useEffect(() => () => void (rafRef.current && cancelAnimationFrame(rafRef.current)), []);

  /* ---------- navigation ---------- */
  const goTo = useCallback(
    (target: number) => {
      const fl = flippedRef.current;
      const to = clamp(Math.round(target), 0, N);
      if (to === fl || turnRef.current) return;
      if (reducedMotion) {
        setFlipped(to);
        setFade((f) => f + 1);
        onChange(to);
        return;
      }
      const dir: 1 | -1 = to > fl ? 1 : -1;
      const list: number[] = [];
      if (dir > 0) for (let i = fl; i < to; i++) list.push(i);
      else for (let i = to; i < fl; i++) list.push(i);
      startTurn({ leaves: list, dir, curl: list.length === 1 && !leaves[list[0]].cover, manual: false });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [N, reducedMotion, onChange, leaves],
  );

  useImperativeHandle(
    ref,
    () => ({
      next: () => goTo(flippedRef.current + 1),
      prev: () => goTo(flippedRef.current - 1),
      goTo,
      isBusy: () => !!turnRef.current,
    }),
    [goTo],
  );

  /* ---------- pointer: edge clicks, drags & swipes ---------- */
  const drag = useRef<{
    id: number;
    x: number;
    y: number;
    lx: number;
    lt: number;
    v: number;
    active: boolean;
    dir: 1 | -1;
    span: number;
    interactive: boolean;
  } | null>(null);

  const onPointerDown = (ev: React.PointerEvent) => {
    if (turnRef.current || (ev.pointerType === 'mouse' && ev.button !== 0)) return;
    const interactive = !!(ev.target as HTMLElement).closest('a, button, input, [data-no-turn]');
    const rect = bookRef.current!.getBoundingClientRect();
    drag.current = {
      id: ev.pointerId,
      x: ev.clientX,
      y: ev.clientY,
      lx: ev.clientX,
      lt: performance.now(),
      v: 0,
      active: false,
      dir: 1,
      span: rect.width * (spread ? 0.75 : 0.9),
      interactive,
    };
  };

  const onPointerMove = (ev: React.PointerEvent) => {
    const g = drag.current;
    if (!g || g.id !== ev.pointerId) return;
    const dx = ev.clientX - g.x;
    const dy = ev.clientY - g.y;
    const now = performance.now();
    g.v = (ev.clientX - g.lx) / Math.max(now - g.lt, 1);
    g.lx = ev.clientX;
    g.lt = now;
    if (!g.active) {
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.2 || turnRef.current) return;
      const fl = flippedRef.current;
      const dir: 1 | -1 = dx < 0 ? 1 : -1;
      if ((dir > 0 && fl >= N) || (dir < 0 && fl <= 0)) return;
      if (reducedMotion) {
        drag.current = null;
        goTo(fl + dir);
        return;
      }
      const leaf = dir > 0 ? fl : fl - 1;
      if (!startTurn({ leaves: [leaf], dir, curl: !leaves[leaf].cover, manual: true })) return;
      g.active = true;
      g.dir = dir;
      try {
        (ev.currentTarget as HTMLElement).setPointerCapture(ev.pointerId);
      } catch {
        /* ignore */
      }
    }
    pRef.current = clamp((g.dir > 0 ? -dx : dx) / g.span, 0, 0.98);
    if (readyRef.current) apply(pRef.current);
  };

  const onPointerUp = (ev: React.PointerEvent) => {
    const g = drag.current;
    drag.current = null;
    if (!g || g.id !== ev.pointerId) return;
    if (g.active) {
      const v = g.v * (g.dir > 0 ? -1 : 1); // + means "towards completing"
      const p = pRef.current;
      const done = v < -0.3 ? false : v > 0.3 || p > 0.4;
      const target = done ? 1 : 0;
      animateTo(target, 220 + 650 * Math.abs(target - p), easeOut);
      return;
    }
    // a click (no drag): the closed cover, or a page-edge zone
    const moved = Math.hypot(ev.clientX - g.x, ev.clientY - g.y);
    if (moved > 8 || turnRef.current) return;
    const fl = flippedRef.current;
    const edge = (ev.target as HTMLElement).closest<HTMLElement>('[data-edge]')?.dataset.edge;
    if (fl === 0 && !g.interactive) return goTo(1);
    if (edge === 'next') goTo(fl + 1);
    else if (edge === 'prev') goTo(fl - 1);
  };

  const onPointerCancel = (ev: React.PointerEvent) => {
    const g = drag.current;
    drag.current = null;
    if (g?.active && g.id === ev.pointerId) animateTo(0, 300, easeOut);
  };

  /* ---------- render ---------- */
  const fl = flipped;
  const turning = new Set(turn?.leaves ?? []);
  const coverW = pageW + o;
  const coverH = pageH + 2 * o;
  const tr = topRight(fl);
  const tl = topLeft(fl);
  const EDGE = spread ? 0.13 : 0.16;

  return (
    <div
      ref={bookRef}
      className={`book book--${mode} ${fl === 0 ? 'is-closed' : ''} ${fl === N ? 'is-end' : ''} ${turn ? 'is-turning' : ''}`}
      style={{ width: spread ? pageW * 2 : pageW, height: pageH, transform: `translateX(${bookX(fl)}px)` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerCancel}
    >
      {/* shadows on the desk */}
      <div className="book__shadow" style={{ left: spineX - 2, top: -o, width: coverW + 4, height: coverH, transform: `translateZ(${-T + 0.2}px)` }} />
      <div
        ref={shadowL}
        className="book__shadow book__shadow--left"
        style={{ left: spineX - coverW - 2, top: -o, width: coverW + 4, height: coverH, transform: `translateZ(${-T + 0.2}px)`, opacity: fl > 0 ? 0.9 : 0 }}
      />
      {/* spine strip */}
      <div className="book__spine" style={{ left: spineX - o * 1.6, top: -o, width: o * 3.2, height: coverH, transform: `translateZ(${-T + 0.4}px)` }} />

      {/* back board with the last page pasted down */}
      <div className="board board--back" style={{ left: spineX, top: -o, width: coverW, height: coverH }}>
        <div className="board__edge" style={{ height: T }} />
        <Inert off={fl !== N} className="pasted" style={{ left: 0, top: o, width: pageW, height: pageH }}>
          {base}
        </Inert>
      </div>

      {/* page-block edges (thickness) */}
      <div className="block-edge" style={{ left: spineX, top: pageH, width: pageW, height: Math.max(tr, 0.5), transform: `translateZ(${tr}px) rotateX(-90deg)` }} />
      {fl > 1 && !(turn && turn.leaves.length > 1) && (
        <div className="block-edge" style={{ left: spineX - pageW, top: pageH, width: pageW, height: Math.max(tl, 0.5), transform: `translateZ(${tl}px) rotateX(-90deg)` }} />
      )}

      {/* leaves */}
      {leaves.map((leaf, i) => {
        const isCover = !!leaf.cover;
        const isTurning = turning.has(i);
        const curl = isTurning && !!turn?.curl;
        const w = isCover ? coverW : pageW;
        const h = isCover ? coverH : pageH;
        const frontOn = !isTurning && i === fl;
        const backOn = !isTurning && spread && i === fl - 1;
        const backContent = isCover ? (
          <div className="board__inner">
            <div className="pasted" style={{ left: o, top: o, width: pageW, height: pageH }}>
              {leaf.back}
            </div>
          </div>
        ) : (
          leaf.back
        );
        return (
          <div
            key={leaf.key}
            ref={(el) => (leafEls.current[i] = el)}
            className={`leaf ${isCover ? 'leaf--cover' : 'leaf--paper'}`}
            style={{ left: spineX, top: isCover ? -o : 0, width: w, height: h, transform: isTurning ? undefined : staticTransform(i, fl) }}
          >
            {curl ? (
              <Strips k={0} sw={w / STRIPS} w={w} h={h} front={leaf.front} back={backContent} />
            ) : (
              <>
                <Inert off={!frontOn} className="face face--front" style={isCover ? { transform: `translateZ(${T}px)` } : undefined}>
                  {leaf.front}
                  <div className="shade" />
                </Inert>
                <Inert off={!backOn} className="face face--back">
                  {backContent}
                  <div className="shade" />
                </Inert>
              </>
            )}
            {isCover && <div className="board__edge board__edge--cover" style={{ height: T, transform: `translateZ(${T}px) rotateX(-90deg)` }} />}
          </div>
        );
      })}

      {/* cast shadows drawn during a turn */}
      <div ref={castR} className="cast cast--right" style={{ left: spineX, top: 0, height: pageH }} />
      <div ref={castL} className="cast cast--left" style={{ right: (spread ? pageW * 2 : pageW) - spineX, top: 0, height: pageH }} />

      {/* clickable page edges */}
      {!turn && fl > 0 && fl < N && (
        <div
          data-edge="next"
          title="Next page"
          className="edge-zone edge-zone--right"
          style={{ left: spineX + pageW * (1 - EDGE), width: pageW * EDGE, height: pageH, transform: `translateZ(${tr + 0.3}px)` }}
        />
      )}
      {!turn && fl > 0 && (
        <div
          data-edge="prev"
          title="Previous page"
          className="edge-zone edge-zone--left"
          style={{ left: spread ? 0 : 0, width: pageW * EDGE, height: pageH, transform: `translateZ(${(spread ? tl : tr) + 0.3}px)` }}
        />
      )}

      {fade > 0 && <div key={fade} className="book__fade" aria-hidden />}
    </div>
  );
});
