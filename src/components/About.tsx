import { useLang } from '../context/LangContext';
import Section from './Section';

export default function About() {
  const { t } = useLang();
  return <Section id="about" title={t.about.title}>
    <p className="bio">{t.about.bio}</p>
    <a className="text-link" href={t.projects.items[0].url} target="_blank" rel="noopener">{t.about.projectLabel}</a>
  </Section>;
}

export function Education() {
  const { t } = useLang();
  return <section id="education" className="sec about-grid">
    <div className="about-side">
      <h3>{t.education.title}</h3>
      <ul className="mini-list">
        {t.education.items.map(item => <li key={item.year}>
          <span className="ml-main">{item.degree}</span>
          <span className="ml-sub">{item.school}</span>
          <span className="ml-year">{item.year}</span>
        </li>)}
      </ul>
    </div>
    <div className="about-side">
      <h3>{t.languages.title}</h3>
      <ul className="lang-list">
        {t.languages.items.map((item, i) => <li key={item.lang}>
          {item.lang}
          <span className="meter" aria-hidden="true"><i style={{ width: ['100%', '72%', '24%'][i] }}/></span>
          <span className="ml-sub">{item.level}</span>
        </li>)}
      </ul>
    </div>
  </section>;
}
