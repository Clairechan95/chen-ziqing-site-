import type { ReactNode } from 'react';

export function Arrow({ className, external = false }: { className: string; external?: boolean }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6">
    <path d={external ? 'M7 17 17 7M7 7h10v10' : 'M5 12h14m-6-6 6 6-6 6'} />
  </svg>;
}

type SectionProps = { id: string; title: string; count?: number; children: ReactNode };

export default function Section({ id, title, count, children }: SectionProps) {
  return <section className="sec" id={id} aria-labelledby={id + '-h'}>
    <div className="section-head">
      <h2 id={id + '-h'}><Arrow className="h-arrow" />{title}</h2>
      {count !== undefined && <span className="count">{String(count).padStart(2, '0')}</span>}
    </div>
    {children}
  </section>;
}
