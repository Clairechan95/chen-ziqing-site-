import { useLang } from '../context/LangContext';
import { ContactLinks } from './Contact';

function IdentityStamp() {
  return <div className="pm-wrap">
    <svg className="postmark" viewBox="0 0 200 200" fill="currentColor" lang="en"
      role="img" aria-label="Claire · Lecturer in French · Jinan University">
      <defs>
        <path id="stamp-role" d="M31 100a69 69 0 0 1 138 0"/>
        <path id="stamp-school" d="M19 100a81 81 0 0 0 162 0"/>
      </defs>
      <g fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="93" strokeWidth="2.5"/>
        <circle cx="100" cy="100" r="58" strokeWidth="1.5"/>
      </g>
      <text textAnchor="middle">
        <textPath href="#stamp-role" startOffset="50%" textLength="181">LECTURER IN FRENCH</textPath>
        <textPath href="#stamp-school" startOffset="50%" textLength="196">JINAN UNIVERSITY</textPath>
      </text>
      <path d="M25 92q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8M175 92q1 7 8 8-7 1-8 8-1-7-8-8 7-1 8-8"/>
      <g transform="rotate(-7 100 100)" fill="none" stroke="currentColor" strokeWidth="2.4"
        strokeLinecap="round" strokeLinejoin="round">
        {/* Hand-lettered Claire */}
        <path d="M78 90C89 72 71 70 59 91S53 133 83 104C98 89 102 68 94 77S74 124 94 106"/>
        <path d="M108 100C102 93 88 114 96 114Q101 114 109 100C101 119 112 113 119 101C111 119 123 113 130 100L125 113Q136 93 137 103C138 110 151 98 145 98C138 98 131 124 154 105M121 94l1-2"/>
        <path d="M72 126Q99 118 137 121" strokeWidth="1.4"/>
      </g>
    </svg>
  </div>;
}

function Portrait() {
  const { t } = useLang();
  return <div className="hero-art">
    <svg className="doodle" viewBox="0 0 200 100" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M4 2C40 68 111 81 99 27C92 -5 46 14 82 54C108 84 160 59 193 18M170 24L193 18L188 43"/>
    </svg>
    <figure className="stamp-wrap">
      <div className="stamp">
        <img src="/avatar.webp" alt={t.hero.name} fetchPriority="high"/>
      </div>
      <IdentityStamp />
    </figure>
  </div>;
}

export default function Hero() {
  const { t, lang } = useLang();
  const h = t.hero;
  return <section className="hero">
    <div className="hero-copy">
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
      <div className="identity">
        <p className="hero-role">{h.title}</p>
        <p className="inst"><span>{h.institution}</span><span>{h.department}</span></p>
      </div>
    </div>
    <Portrait />
    <div className="hero-meta">
      <div className="research">
        <h2>{h.research}</h2>
        <ul>{h.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
      </div>
      <ContactLinks compact />
    </div>
  </section>;
}
