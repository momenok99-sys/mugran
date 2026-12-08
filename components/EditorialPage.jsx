import Link from 'next/link';
import './EditorialPage.css';

export function PageIntro({ title, children }) {
  return (
    <header className="folio-intro folio-shell">
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </header>
  );
}

export function Art({ src, alt, className = '', priority = false }) {
  return (
    <div className={`folio-art ${className}`}>
      <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" />
    </div>
  );
}

export function Arrow() {
  return <span className="folio-arrow" aria-hidden="true">↗</span>;
}

export function TextLink({ href, children }) {
  return <Link className="folio-link" href={href}>{children}<Arrow /></Link>;
}
