import { useEffect, useRef } from 'react';
import { useLang } from '../context/LangContext';

export default function Navbar() {
  const { lang, setLang, t } = useLang();
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => { if (menu.current) menu.current.open = false };

  useEffect(() => {
    // Safari may blur the summary without focusing the tapped link.
    // Dismiss only when a pointer or keyboard focus actually moves outside.
    const dismissOutside = (event: Event) => {
      const panel = menu.current;
      if (panel?.open && event.target instanceof Node && !panel.contains(event.target)) {
        panel.open = false;
      }
    };
    document.addEventListener('pointerdown', dismissOutside, true);
    document.addEventListener('focusin', dismissOutside, true);
    return () => {
      document.removeEventListener('pointerdown', dismissOutside, true);
      document.removeEventListener('focusin', dismissOutside, true);
    };
  }, []);

  // Allow native fragment navigation to start before hiding the link.
  const closeAfterNavigation = () => {
    if (menu.current?.open) requestAnimationFrame(close);
  };
  const links = Object.entries(t.nav).map(([id, label]) =>
    <a key={id} href={'#' + id} onClick={closeAfterNavigation}>{label}</a>);

  return <header className="topbar">
    <div className="topbar-in">
      <a href="#top" className="brand" onClick={close}>
        <span className="brand-zh" lang="zh">陈子晴</span>
        <span className="brand-en">Chen Ziqing</span>
      </a>
      <nav className="nav-desk">{links}</nav>
      <div className="bar-right">
        <div className="lang-switch" role="group" aria-label="语言 / Language / Langue">
          {(['zh', 'en', 'fr'] as const).map(code =>
            <button key={code} lang={code} aria-pressed={lang === code}
              onClick={() => { close(); setLang(code) }}>
              {code === 'zh' ? '中' : code.toUpperCase()}
            </button>)}
        </div>
        <details className="nav-mobile" ref={menu}
          onKeyDown={e => {
            if (e.key === 'Escape' && e.currentTarget.open) {
              close();
              e.currentTarget.querySelector('summary')?.focus();
            }
          }}>
          <summary aria-label={lang === 'zh' ? '菜单' : 'Menu'}><span/><span/></summary>
          <nav>{links}</nav>
        </details>
      </div>
    </div>
  </header>;
}
