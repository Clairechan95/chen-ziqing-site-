import { useLang } from '../context/LangContext';
import Section from './Section';

export default function Teaching() {
  const { t: { teaching } } = useLang();
  return <Section id="teaching" title={teaching.title}>
    <p className="statement">{teaching.subtitle}</p>
    <ol className="courses">
      {teaching.courses.map((course, i) => <li key={course}>
        <span className="c-num">{String(i + 1).padStart(2, '0')}</span>
        <span className="c-name">{course}</span>
      </li>)}
    </ol>
  </Section>;
}
