import { useRef } from 'react';
import { useLang } from '../context/LangContext';
import Section, { Arrow } from './Section';

const orcid = '0009-0007-9834-1653';

export function ContactLinks({ compact = false }: { compact?: boolean }) {
  const { t } = useLang();
  const qr = useRef<HTMLDialogElement>(null);
  return <div className="hero-links">
    {compact && <a className="btn" href={'mailto:' + t.hero.email}>{t.hero.email}</a>}
    <a className="btn" href={'https://orcid.org/' + orcid} target="_blank" rel="noopener">
      <span className="orcid" aria-hidden="true">iD</span>ORCID{!compact && ' ' + orcid}
    </a>
    {!compact && <a className="btn" href="https://fc.jnu.edu.cn/2022/0524/c33871a701069/page.htm" target="_blank" rel="noopener">
      {t.contact.facultyPage}<Arrow className="btn-ic" external />
    </a>}
    <a className="btn" href="https://space.bilibili.com/499064854" target="_blank" rel="noopener">{t.hero.bilibili}</a>
    <button className="btn" onClick={() => qr.current?.showModal()}>{t.hero.wechat}</button>
    <dialog className="dlg dlg-qr" ref={qr} aria-label={t.hero.wechat}
      onClick={e => { if (e.target === e.currentTarget) qr.current?.close() }}>
      <div className="dlg-in">
        <img src="/wechat-qr.webp" alt={t.hero.wechat} />
        <p>{t.hero.wechat}</p>
        <button className="x" aria-label={t.controls.close} onClick={() => qr.current?.close()}>×</button>
      </div>
    </dialog>
  </div>;
}

export default function Contact() {
  const { t } = useLang();
  return <Section id="contact" title={t.contact.title}>
    <div className="contact-in">
      <span className="c-label">{t.contact.email}</span>
      <a className="big-mail" href={'mailto:' + t.hero.email}>{t.hero.email}</a>
      <ContactLinks />
    </div>
  </Section>;
}
