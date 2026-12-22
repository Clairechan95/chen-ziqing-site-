import { useRef, useState } from 'react';
import { useLang } from '../context/LangContext';
import Section, { Arrow } from './Section';

export default function Gallery() {
  const { t: { gallery, controls } } = useLang();
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const current = gallery.items[index];
  const total = gallery.items.length;
  const step = (delta: number) => setIndex(i => (i + delta + total) % total);

  const start = useRef<{ x: number; y: number } | null>(null);
  const photoEvents = {
    onTouchStart(event: React.TouchEvent) {
      const touch = event.touches[0];
      start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
    },
    onTouchEnd(event: React.TouchEvent) {
      if (!start.current) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - start.current.x;
      const dy = touch.clientY - start.current.y;
      if (Math.abs(dx) > Math.max(45, Math.abs(dy) * 1.5)) step(dx < 0 ? 1 : -1);
      start.current = null;
    },
  };
  function navigate(event: React.KeyboardEvent) {
    if (event.key === 'ArrowLeft') step(-1);
    if (event.key === 'ArrowRight') step(1);
  }

  const controlsBar = <div className="box-bar">
    <span>{index + 1} / {total}</span><p aria-live="polite">{current.caption}</p>
    <div className="box-nav">
      <button aria-label={controls.prev} onClick={() => step(-1)}><Arrow className="flip"/></button>
      <button aria-label={controls.next} onClick={() => step(1)}><Arrow className="next"/></button>
    </div>
  </div>;

  return <Section id="gallery" title={gallery.title} count={total}>
    <div className="gallery" onKeyDown={navigate}>
      <button className="gallery-photo" aria-label={controls.zoom} {...photoEvents}
        onClick={() => dialog.current?.showModal()}>
        <img src={current.src} alt={current.caption} />
        <span aria-hidden="true"><Arrow className="btn-ic" external /></span>
      </button>
      {controlsBar}
      <div className="thumbnails">
        {gallery.items.map((item, i) => <button key={item.src} aria-pressed={index === i}
          onClick={() => setIndex(i)}>
          <img src={item.src} alt={item.caption} />
        </button>)}
      </div>
    </div>
    <dialog className="dlg" ref={dialog} aria-label={gallery.title} onKeyDown={navigate}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}>
      <div className="box-in">
        <img src={current.src} alt={current.caption} {...photoEvents} />
        <button className="x" aria-label={controls.close} onClick={() => dialog.current?.close()}>×</button>
        {controlsBar}
      </div>
    </dialog>
  </Section>;
}
