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

  return <Section id="gallery" title={gallery.title}>
    <ul className="gallery">
      {gallery.items.map((item, i) => <li className="g-item" key={item.src}>
        <button onClick={() => { setIndex(i); dialog.current?.showModal() }}>
          <span className="g-img"><img src={item.src} alt="" loading="lazy" /></span>
          <span className="g-cap">{item.caption}</span>
        </button>
      </li>)}
    </ul>
    <dialog className="dlg" ref={dialog} aria-label={gallery.title}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      }}>
      <div className="box-in">
        <img src={current.src} alt={current.caption} loading="lazy" />
        <button className="x" aria-label={controls.close} onClick={() => dialog.current?.close()}>×</button>
        <div className="box-bar">
          <span>{index + 1} / {total}</span><p aria-live="polite">{current.caption}</p>
          <div className="box-nav">
            <button aria-label={controls.prev} onClick={() => step(-1)}><Arrow className="flip"/></button>
            <button aria-label={controls.next} onClick={() => step(1)}><Arrow className="next"/></button>
          </div>
        </div>
      </div>
    </dialog>
  </Section>;
}
