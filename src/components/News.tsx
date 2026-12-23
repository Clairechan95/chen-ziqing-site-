import { useLang } from '../context/LangContext';
import Section, { Arrow } from './Section';

export default function News() {
  const { t } = useLang();
  const project = t.projects.items[1];
  const award = t.awards.items[0];
  const cards = [
    ...t.publications.items.slice(0, 2).map(p => ({
      type: 'pub', label: t.news.paper, year: p.year, title: p.newsTitle ?? p.title,
      meta: p.journal, href: '#' + (p.id ?? 'publications'), articleUrl: p.articleUrl,
    })),
    { type: 'proj', label: t.news.project, year: project.year.slice(0, 4),
      title: project.newsTitle ?? project.name, meta: project.tag, href: '#projects' },
    { type: 'award', label: t.news.award, year: award.year,
      title: award.newsTitle ?? award.desc, meta: award.newsMeta, href: '#awards' },
  ];
  return <Section id="news" title={t.news.title}>
    <ul className="news-grid">
      {cards.map(card => <li className={'news-card nk-' + card.type} key={card.title}>
        <div className="nc-top"><span className="nc-kind">{card.label}</span>
          <span className="nc-year">{card.year}</span></div>
        <h3 className="nc-title"><a href={card.href}>{card.title}</a></h3>
        <div className="nc-foot">
          <span className="nc-meta">{card.meta}</span>
          {'articleUrl' in card && card.articleUrl &&
            <a className="nc-source" href={card.articleUrl} target="_blank" rel="noopener">
              {t.news.readArticle}<Arrow className="btn-ic" external />
            </a>}
          <Arrow className="nc-ic"/>
        </div>
      </li>)}
    </ul>
  </Section>;
}
