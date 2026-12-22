import { useLang } from '../context/LangContext';
import { pages, type Page } from '../pages';
import { Arrow } from './Section';

export default function Navbar({ page, prev, next }: { page: Page; prev: Page; next: Page }) {
  const { lang, setLang, t } = useLang();
  const links = pages.map(id =>
    <a key={id} href={'#' + id} aria-current={id === page ? 'page' : undefined}>{t.nav[id]}</a>);

  return <header className="topbar">
    <div className="topbar-in">
      <a href="#top" className="brand">
        <span className="brand-zh" lang="zh">陈子晴</span>
        <span className="brand-en">Chen Ziqing</span>
      </a>
      <nav className="nav-desk">{links}</nav>
      <div className="bar-right">
        <div className="folio">
          <a href={'#' + prev} rel="prev" aria-label={t.controls.prevPage + ' · ' + t.nav[prev]} title={t.nav[prev]}>
            <Arrow className="flip"/>
          </a>
          <span><b>0{pages.indexOf(page) + 1}</b> / 0{pages.length}</span>
          <a href={'#' + next} rel="next" aria-label={t.controls.nextPage + ' · ' + t.nav[next]} title={t.nav[next]}>
            <Arrow className="next"/>
          </a>
        </div>
        <div className="lang-switch" role="group" aria-label="语言 / Language / Langue">
          {(['zh', 'en', 'fr'] as const).map(code =>
            <button key={code} lang={code} aria-pressed={lang === code}
              onClick={() => setLang(code)}>
              {code === 'zh' ? '中' : code.toUpperCase()}
            </button>)}
        </div>
      </div>
    </div>
  </header>;
}
