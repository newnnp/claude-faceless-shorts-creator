/* A plate, shown large. Opened from the Plates spread; Esc or a click closes it. */
import { useEffect, useRef } from 'react';
import type { Plate } from './content';

export function Lightbox({ plate, onClose }: { plate: Plate; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    const restore = document.activeElement as HTMLElement | null;
    d.showModal();
    const onCancel = (e: Event) => (e.preventDefault(), onClose());
    d.addEventListener('cancel', onCancel);
    return () => {
      d.removeEventListener('cancel', onCancel);
      restore?.focus?.();
    };
  }, [onClose]);

  const src = plate.media.type === 'image' ? plate.media.src : '';
  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={plate.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <figure className="lightbox__fig">
        <img src={src} alt={plate.media.alt} />
        <figcaption>
          <span className="display">{plate.title}</span>
          <span className="lightbox__note">{plate.note}</span>
        </figcaption>
      </figure>
      <button type="button" className="ctrl ctrl--text lightbox__close" onClick={onClose} autoFocus>
        Close
      </button>
    </dialog>
  );
}
