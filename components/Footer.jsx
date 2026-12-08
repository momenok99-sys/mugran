'use client';

import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTiktok, FaWhatsapp } from 'react-icons/fa6';
import { useLanguage } from '../context/LanguageContext';
import { businessIdentity } from '../lib/businessIdentity';
import { socialLinks } from './socialLinks';
import { siteNavigation } from './siteNavigation';
import './MugranFooter.css';

const icons = { Instagram: FaInstagram, TikTok: FaTiktok, LinkedIn: FaLinkedinIn, Facebook: FaFacebookF, WhatsApp: FaWhatsapp };

export default function Footer() {
  const { lang, isRTL, toggleLang } = useLanguage();
  const t = siteNavigation[lang];
  return (
    <footer className="mg-footer" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="mg-footer-inner">
        <div className="mg-footer-main">
          <div className="mg-footer-identity">
            <Link href={isRTL ? '/ar' : '/'} aria-label={t.home} className="mg-footer-logo">
              <img src={isRTL ? '/arlogo.svg' : '/H Logo.svg'} alt="" width="206" height="63" />
            </Link>
            <p>{isRTL ? 'وكالة إبداعية مستقلة في دبي.' : 'Independent creative agency in Dubai.'}</p>
            <a className="mg-footer-email" href={'mailto:' + businessIdentity.email} dir="ltr">{businessIdentity.email}</a>
          </div>
          <nav aria-label={isRTL ? 'روابط الموقع' : 'Footer navigation'} className="mg-footer-navigation">
            {t.pages.map(([label, href]) => <Link key={href} href={'/' + lang + href}>{label}</Link>)}
          </nav>
          <nav aria-label={t.serviceMenu} className="mg-footer-navigation">
            {t.services.map(([label, href]) => <Link key={href} href={'/' + lang + href}>{label}</Link>)}
          </nav>
        </div>
        <div className="mg-footer-end">
          <span>{isRTL ? '© مُقرن الإبداعية ' : '© Mugran Creative '}{new Intl.NumberFormat(lang, { useGrouping: false }).format(new Date().getFullYear())}</span>
          <div className="mg-footer-social">
            {socialLinks.map(({ name, href }) => {
              const Icon = icons[name];
              return <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={isRTL ? 'مُقرن على ' + name : 'Mugran on ' + name} title={name}><Icon aria-hidden="true" /></a>;
            })}
          </div>
          <button type="button" className="mg-footer-language" lang={isRTL ? 'en' : 'ar'} onClick={toggleLang}>{isRTL ? 'English' : 'العربية'}</button>
        </div>
      </div>
    </footer>
  );
}