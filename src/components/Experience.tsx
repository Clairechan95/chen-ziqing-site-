import { useLang } from '../context/LangContext';
import Section from './Section';

export default function Experience() {
  const { t: { experience } } = useLang();
  return <Section id="experience" title={experience.title} count={experience.items.length}>
    <ul className="career">
      {experience.items.map((item, index) => <li className="position" key={index}>
        <div className="tenure">
          {item.period}
          {item.ongoing && <span> — {item.ongoing}</span>}
        </div>
        <details className="position-body">
          <summary>
            <h3>{item.role}</h3>
            <p className="position-meta">
              <span>{item.org}</span>
              <span className="location">{item.location}</span>
            </p>
          </summary>
          <p className="row-desc">{item.desc}</p>
        </details>
      </li>)}
    </ul>
  </Section>;
}
