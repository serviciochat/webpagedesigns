import { DATA, getLanguage, setLanguage } from '../content';
import { useState } from 'react';
import { ChipLink, Cta, Lines } from './Ui';

export default function Header() {
  const d = DATA.header;
  const [language, setCurrentLanguage] = useState(getLanguage());
  const choose = (next: 'es' | 'en') => { setLanguage(next); setCurrentLanguage(next); };
  return (
    <header className="hd">
      <nav className="hd-nav" aria-label="Main">{d.nav.map(([t, h]) => <ChipLink key={h} text={t} href={h} />)}</nav>
      <a className="hd-logo" href="#top">{d.brand}</a>
      <div className="hd-end"><div className="hd-lang" aria-label="Language selector"><button type="button" className={language === 'es' ? 'is-active' : ''} aria-pressed={language === 'es'} onClick={() => choose('es')}>ES</button><span>/</span><button type="button" className={language === 'en' ? 'is-active' : ''} aria-pressed={language === 'en'} onClick={() => choose('en')}>EN</button></div><p className="hd-hours t-micro"><Lines lines={d.hours} /></p><Cta link={d.cta} /></div>
    </header>
  );
}