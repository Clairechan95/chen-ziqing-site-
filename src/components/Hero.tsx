import { useLang } from '../context/LangContext';
import { ContactLinks } from './Contact';

function Portrait() {
  const { lang, t } = useLang();
  return <div className="hero-art">
    <svg className="doodle" viewBox="0 0 200 100" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 2C40 68 111 81 99 27C92 -5 46 14 82 54C108 84 160 59 193 18M170 24L193 18L188 43"/>
    </svg>
    <figure className="stamp-wrap">
      <div className="stamp">
        <img src="/avatar.webp" alt={t.hero.name} fetchPriority="high"/>
        <span className="stamp-val">{t.hero.name}</span>
      </div>
      <div className="pm-wrap" aria-hidden="true">
        <svg className="postmark" viewBox="0 0 200 200" fill="currentColor">
          <g className="postmark-spin">
            <circle cx="100" cy="100" r="93" fill="none" stroke="currentColor" strokeWidth="2"/>
            <circle cx="100" cy="100" r="56" fill="none" stroke="currentColor" strokeWidth="1.5"/>
            <path id="ring" fill="none" d="M100 24a76 76 0 1 1 0 152a76 76 0 1 1 0 -152"/>
            <text fontSize={lang === 'zh' ? 15 : 13}>
              <textPath href="#ring" textLength="472">✦ {lang === 'zh' ? '语言是桥，文化是岸 ✦ 语言是桥，文化是岸 ' : t.footer.text}</textPath>
            </text>
          </g>
          <text x="100" y="110" textAnchor="middle" className="pm-mid">Claire</text>
        </svg>
      </div>
    </figure>
  </div>;
}

export default function Hero() {
  const { t, lang } = useLang();
  const h = t.hero;
  return <section className="hero">
    <div className="hero-copy">
      <p className="hero-role">{h.title}<span className="dot"/>{h.department}</p>
      <h1 className="hero-name">
        <span className={lang === 'zh' ? 'name-main cjk' : 'name-main'}>
          {h.name}
          <span className="sticker st-sun" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <polygon fill="var(--sun)" points={Array.from({ length: 32 }, (_, i) => {
                const a = i * Math.PI / 16;
                const r = i % 2 ? 41 : 50;
                return [50 + r * Math.cos(a), 50 + r * Math.sin(a)].join(',');
              }).join(' ')}/>
            </svg>
            <span>Bonjour !</span>
          </span>
        </span>
        <span className={lang === 'zh' ? 'name-sub' : 'name-sub cjk'}>
          {h.nameEn}
        </span>
      </h1>
      <div className="hero-meta">
        <p className="inst">{h.institution}</p>
        <div className="research">{h.research}
          <ul>{h.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
        </div>
        <ContactLinks compact />
      </div>
    </div>
    <Portrait />
  </section>;
}
