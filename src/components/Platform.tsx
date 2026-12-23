import { useRef, useState } from 'react';
import { useLang } from '../context/LangContext';
import { Arrow } from './Section';

export default function Platform() {
  const { lang, t: { projects, controls } } = useLang();
  const brand = lang === 'zh' ? '法语听记' : 'OuiOuiAI';
  const platform = projects.items[0];
  const preview = projects.preview;
  const shots = [
    { src: '/ouioui-flaner.jpg', mobile: '/ouioui-flaner-mobile.jpg', label: preview.example, alt: preview.resultAlt },
    { src: '/ouioui-listening.jpg', mobile: '/ouioui-listening-mobile.jpg', label: preview.listening, alt: preview.listeningAlt },
  ];
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const current = shots[index];
  const step = (delta: number) => setIndex(i => (i + delta + shots.length) % shots.length);
  const screen = <picture>
    <source media="(max-width: 600px)" srcSet={current.mobile} width="480" height="416" />
    <img src={current.src} alt={current.alt} width="1280" height="720" loading="lazy" />
  </picture>;

  return <article className="platform" aria-labelledby="platform-title">
    <div className="platform-copy">
      <div className="platform-meta">
        <span className="tag tag-sun">{platform.tag}</span>
        <span>{platform.year}</span>
      </div>
      <h3 id="platform-title">
        <span className="platform-name">{brand.slice(0, -2)}<span>{brand.slice(-2)}</span></span>
        {platform.name}
      </h3>
      <p>{platform.desc}</p>
      <a className="btn platform-link" href={platform.url} target="_blank" rel="noopener">
        {platform.cta}<Arrow className="btn-ic" external />
      </a>
    </div>
    <figure className="platform-preview">
      <button className="platform-screen" type="button" aria-label={preview.zoom + ' · ' + current.label}
        onClick={() => dialog.current?.showModal()}>
        <span className="platform-bar" aria-hidden="true">
          <span className="browser-dots"><i/><i/><i/></span>
          <span>ouiouiai.com</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
            <path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>
          </svg>
        </span>
        {screen}
      </button>
      <figcaption>
        {shots.map((shot, i) =>
          <button key={shot.src} type="button" aria-pressed={i === index} onClick={() => setIndex(i)}>
            {shot.label}
          </button>)}
      </figcaption>
    </figure>
    <dialog ref={dialog} className="dlg" aria-label={brand}
      onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}
      onKeyDown={e => {
        if (e.key === 'ArrowLeft') step(-1);
        if (e.key === 'ArrowRight') step(1);
      }}>
      <div className="box-in">
        {screen}
        <button className="x" aria-label={controls.close} onClick={() => dialog.current?.close()}>×</button>
        <div className="box-bar">
          <span>{index + 1} / {shots.length}</span>
          <p aria-live="polite">{current.label}</p>
          <div className="box-nav">
            <button aria-label={controls.prev} onClick={() => step(-1)}><Arrow className="flip"/></button>
            <button aria-label={controls.next} onClick={() => step(1)}><Arrow className="next"/></button>
          </div>
        </div>
      </div>
    </dialog>
  </article>;
}
