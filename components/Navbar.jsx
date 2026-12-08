'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiArrowUpRight, FiChevronDown, FiMenu, FiX } from 'react-icons/fi';
import gsap from 'gsap';
import { useLanguage } from '../context/LanguageContext';
import { siteNavigation } from './siteNavigation';
import { magneticButton } from './mugranMotion';
import './Navbar.css';

export default function Navbar() {
  const { lang, isRTL, toggleLang, openProjectModal } = useLanguage();
  const path = usePathname() || '/';
  const [servicesOpen, setServicesOpen] = useState(false);
  const popup = useRef(null);
  const serviceButton = useRef(null);
  const drawer = useRef(null);
  const menuButton = useRef(null);
  const projectArea = useRef(null);
  const base = '/' + lang;
  const home = isRTL ? '/ar' : '/';
  const t = siteNavigation[lang];
  const sectionPath = path.replace(/^\/(en|ar)(?=\/|$)/, '') || '/';

  useEffect(() => {
    setServicesOpen(false);
    drawer.current?.close();
  }, [path]);

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)');
    const closeInactiveMenu = () => {
      if (wide.matches) drawer.current?.close();
      else setServicesOpen(false);
    };
    wide.addEventListener('change', closeInactiveMenu);
    return () => wide.removeEventListener('change', closeInactiveMenu);
  }, []);

  useEffect(() => {
    const area = projectArea.current;
    const motion = gsap.matchMedia();
    motion.add('(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => (
      magneticButton(area, area.querySelector('button'), { x: 5, y: 3 })
    ), area);
    return () => motion.revert();
  }, []);

  useEffect(() => {
    if (!servicesOpen) return;
    const outside = (event) => {
      if (!popup.current?.contains(event.target)) setServicesOpen(false);
    };
    const escape = (event) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
        serviceButton.current?.focus();
      }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [servicesOpen]);

  const startProject = () => {
    if (drawer.current?.open) {
      drawer.current.close();
      menuButton.current?.focus();
    }
    openProjectModal();
  };

  const pageLink = ([label, href], inDrawer = false) => (
    <Link
      key={href}
      href={base + href}
      aria-current={sectionPath === href ? 'page' : undefined}
      onClick={() => { setServicesOpen(false); if (inDrawer) drawer.current?.close(); }}
    >{label}</Link>
  );

  const logo = (
    <Link href={home} className="mg-wordmark" aria-label={t.home} onClick={() => drawer.current?.close()}>
      <Image src={isRTL ? '/arlogo.svg' : '/H Logo.svg'} alt="" width={154} height={46} priority />
    </Link>
  );
  const language = (
    <button
      type="button" className="mg-language" lang={isRTL ? 'en' : 'ar'}
      aria-label={isRTL ? 'Switch to English' : 'التبديل إلى العربية'}
      onClick={() => { drawer.current?.close(); toggleLang(); }}
    >{isRTL ? 'EN' : 'العربية'}</button>
  );
  const project = <button type="button" className="mg-project" onClick={startProject}>{t.project}<FiArrowUpRight aria-hidden="true" /></button>;

  return (
    <header className="mg-header" data-home={sectionPath === '/' ? '' : undefined}
      data-work-cover={sectionPath === '/work' ? '' : undefined} dir={isRTL ? 'rtl' : 'ltr'}>
      <a className="mg-skip" href="#main-content">{t.skip}</a>
      <div className="mg-header-inner">
        {logo}
        <nav className="mg-primary" aria-label={t.primary}>
          {t.pages.map((page) => page[1] === '/services' ? (
            <div key={page[1]} className="mg-services-nav" ref={popup}>
              {pageLink(page)}
              <button
                type="button" ref={serviceButton} className="mg-disclose"
                aria-label={t.serviceMenu} aria-expanded={servicesOpen} aria-controls="mg-service-menu"
                onClick={() => setServicesOpen(!servicesOpen)}
              ><FiChevronDown aria-hidden="true" /></button>
              <div className="mg-service-popup" id="mg-service-menu" aria-hidden={!servicesOpen} inert={servicesOpen ? undefined : ''}>
                {t.services.map((service) => pageLink(service))}
              </div>
            </div>
          ) : pageLink(page))}
        </nav>
        <div className="mg-header-actions">
          {language}
          <span className="mg-project-area" ref={projectArea}>{project}</span>
          <button
            type="button" ref={menuButton} className="mg-menu-trigger" aria-haspopup="dialog"
            aria-label={t.menu} aria-controls="mg-menu"
            onClick={() => drawer.current?.showModal()}
          ><span>{t.menu}</span><FiMenu aria-hidden="true" /></button>
        </div>
      </div>
      <dialog id="mg-menu" ref={drawer} className="mg-drawer" aria-label={t.primary}>
        <div className="mg-drawer-top">
          {logo}
          <button type="button" className="mg-drawer-close" aria-label={t.close} onClick={() => drawer.current.close()}><FiX aria-hidden="true" /></button>
        </div>
        <nav aria-label={t.primary} className="mg-drawer-pages">{t.pages.map((page) => pageLink(page, true))}</nav>
        <nav aria-label={t.serviceMenu} className="mg-drawer-services">{t.services.map((service) => pageLink(service, true))}</nav>
        <div className="mg-drawer-actions">{project}{language}</div>
      </dialog>
    </header>
  );
}
