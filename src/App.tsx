import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { LangProvider, useLang } from './context/LangContext';
import News from './components/News';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About, { Education } from './components/About';
import Experience from './components/Experience';
import Publications from './components/Publications';
import Teaching from './components/Teaching';
import Projects from './components/Projects';
import Gallery from './components/Gallery';
import Awards from './components/Awards';
import { pages, pageFor } from './pages';
import { Arrow } from './components/Section';
import Footer from './components/Footer';

export default function App() {
  return <LangProvider><Site /></LangProvider>;
}

function readAnchor() {
  return window.location.hash.slice(1) || 'top';
}

function Site() {
  const { lang, t } = useLang();
  const [anchor, setAnchor] = useState(readAnchor);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const page = pageFor(anchor);
  const index = pages.indexOf(page);
  const prev = pages[(index + pages.length - 1) % pages.length];
  const next = pages[(index + 1) % pages.length];

  useEffect(() => { document.documentElement.lang = lang }, [lang]);
  useEffect(() => {
    function navigate() {
      const target = readAnchor();
      const destination = pageFor(target);
      if (destination === page || matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setAnchor(target);
        return;
      }

      const reverse = destination === prev || (destination !== next && pages.indexOf(destination) < index);
      const update = () => flushSync(() => setAnchor(readAnchor()));
      if (document.startViewTransition) {
        document.documentElement.dataset.turn = reverse ? 'back' : 'forward';
        document.startViewTransition(update);
      } else {
        update();
        document.querySelector('main')?.animate([
          { transform: 'perspective(160vw) rotateY(' + (reverse ? -58 : 58) + 'deg)',
            transformOrigin: reverse ? 'right' : 'left', opacity: .4, boxShadow: '0 0 40px #14141445' },
          { transform: 'none', transformOrigin: reverse ? 'right' : 'left', opacity: 1, boxShadow: 'none' },
        ], { duration: 430, easing: 'ease-out' });
      }
    }
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, [index, next, page, prev]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
      if (event.target instanceof Element && event.target.closest('dialog, .gallery, input, select, textarea, [contenteditable]')) return;
      if (event.key === 'ArrowLeft') window.location.hash = prev;
      if (event.key === 'ArrowRight') window.location.hash = next;
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);
  useLayoutEffect(() => {
    // A cross-page fragment may only exist after React mounts the new page.
    const section = anchor !== page && document.getElementById(anchor);
    if (section) section.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [anchor, page]);

  return <div className={'site lang-' + lang} id="top">
    <Navbar page={page} prev={prev} next={next} />
    <main key={page} id={page === 'research' ? page : undefined} aria-label={t.nav[page]}
      onTouchStart={event => {
        touch.current = null;
        const { clientX: x, clientY: y } = event.touches[0];
        if (event.touches.length !== 1 || x < 28 || x > innerWidth - 28) return;
        if (event.target instanceof Element && event.target.closest('.gallery, dialog, button, summary')) return;
        touch.current = { x, y };
      }}
      onTouchCancel={() => { touch.current = null }}
      onTouchEnd={event => {
        const start = touch.current;
        touch.current = null;
        if (!start || window.getSelection()?.type === 'Range') return;
        const dx = event.changedTouches[0].clientX - start.x;
        const dy = event.changedTouches[0].clientY - start.y;
        if (Math.abs(dx) > Math.max(70, 2 * Math.abs(dy))) window.location.hash = dx < 0 ? next : prev;
      }}>
      {page === 'top' && <><Hero /><News /><About /></>}
      {page === 'research' && <><Publications anchor={anchor} /><Projects research /></>}
      {page === 'teaching' && <><Teaching /><Projects /></>}
      {page === 'experience' && <><Experience /><Education /><Awards /></>}
      {page === 'gallery' && <Gallery />}
      <nav className="pager" aria-label={t.nav[page]}>
        <a href={'#' + prev} rel="prev"><Arrow className="flip" />{t.nav[prev]}</a>
        <span>{index + 1} / {pages.length}</span>
        <a href={'#' + next} rel="next">{t.nav[next]}<Arrow className="next" /></a>
      </nav>
    </main>
    <Footer page={page} />
  </div>;
}
