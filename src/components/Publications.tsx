import { useLang } from '../context/LangContext';
import Section, { Arrow } from './Section';

export default function Publications({ anchor }: { anchor: string }) {
  const { t: { publications } } = useLang();
  return <Section id="publications" title={publications.title} count={publications.items.length}>
    <ul className="rows">
      {publications.items.map(p => {
        const content = <>
          <span className="pub-year">{p.year}</span>
          <div className="pub-body">
            <h3>{p.title}</h3>
            {p.titleFr && <p className="pub-alt">{p.titleFr}</p>}
            <div className="pub-meta">{p.journal}
              <span className="chip">{p.level}</span>
              <span className="chip chip-line">{p.role}</span>
            </div>
          </div>
          {p.url && <span className="pub-go"><Arrow className="go-ic" external /></span>}
        </>;
        return <li key={p.title} id={p.id} aria-current={p.id === anchor ? 'location' : undefined}>{p.url
          ? <a className="row pub-row is-link" href={p.url} target="_blank" rel="noopener">{content}</a>
          : <div className="row pub-row">{content}</div>}</li>;
      })}
    </ul>
  </Section>;
}
