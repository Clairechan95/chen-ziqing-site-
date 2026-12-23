import { useLang } from '../context/LangContext';
import Platform from './Platform';
import Section from './Section';

export default function Projects({ research = false }: { research?: boolean }) {
  const { t: { projects } } = useLang();
  const [, provincial, ...items] = projects.items;

  if (research) return <Section id="projects" title={projects.academic}>
    <article className="row proj-row">
      <div className="proj-side">
        <span className="tag tag-blue">{provincial.tag}</span>
        <span className="row-period">{provincial.year}</span>
      </div>
      <div className="proj-main">
        <h3>{provincial.name}</h3>
        <p className="row-desc">{provincial.desc}</p>
        <a className="text-link" href="#practice">{projects.more} →</a>
      </div>
    </article>
  </Section>;

  return <Section id="practice" title={projects.practice} count={items.length + 1}>
    <Platform />
    <ul className="rows">
      {items.map((item, i) => <li key={i} className="row proj-row">
        <div className="proj-side">
          <span className={'tag tag-' + ['blue','red','sun','ink'][i % 4]}>{item.tag}</span>
          <span className="row-period">{item.year}</span>
        </div>
        <details className="proj-main">
          <summary><h3>{item.name}</h3></summary>
          <p className="row-desc">{item.desc}</p>
          {item.stats && <div className="stats">
            {item.stats.map(stat => {
              const value = stat.match(/^[\d,]+(?: (?:万|\d{3}))?\+?/)?.[0] ?? '';
              return <div key={stat} className="stat">
                <span className="stat-n">{value}</span>
                <span className="stat-l">{stat.slice(value.length).trim()}</span>
              </div>;
            })}
          </div>}
          {item.highlights && <ul className="highlights">
            {item.highlights.map(text => <li key={text}><span aria-hidden="true">✦</span>{text}</li>)}
          </ul>}
        </details>
      </li>)}
    </ul>
  </Section>;
}
