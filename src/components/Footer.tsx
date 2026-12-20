import { useLang } from '../context/LangContext';

const lastUpdated = '2026-12-20';

export default function Footer() {
  const { t, lang } = useLang();
  return <footer className="foot">
    <p className={lang === 'zh' ? 'motto cjk' : 'motto'}>{t.footer.text}</p>
    <div className="foot-row">
      <span>{t.hero.name} · {t.hero.institution}</span>
      <span className="updated">{t.footer.updated} <time dateTime={lastUpdated}>
        {new Intl.DateTimeFormat(lang, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(lastUpdated))}
      </time></span>
      <a href="#top" aria-label={{ zh: '回到顶部', en: 'Back to top', fr: 'Haut de page' }[lang]}>↑</a>
    </div>
  </footer>;
}
