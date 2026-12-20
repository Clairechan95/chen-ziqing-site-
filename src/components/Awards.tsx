import { useLang } from '../context/LangContext';
import Section from './Section';

export default function Awards() {
  const { t: { awards } } = useLang();
  return <Section id="awards" title={awards.title} count={awards.items.length}>
    <ul className="rows">
      {awards.items.map(item => <li className="row award-row" key={item.year}>
        <span className="pub-year">{item.year}</span><p>{item.desc}</p>
      </li>)}
    </ul>
  </Section>;
}
