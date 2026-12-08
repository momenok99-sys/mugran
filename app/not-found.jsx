'use client';

import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { Arrow } from '../components/EditorialPage';

export default function NotFound() {
  const { isRTL } = useLanguage();
  return (
    <div className="folio-page">
      <section className="folio-shell folio-missing">
        <h1>{isRTL ? 'الصفحة غير موجودة.' : 'Page not found.'}</h1>
        <Link className="folio-button" href={isRTL ? '/ar' : '/'}>
          {isRTL ? 'العودة للرئيسية' : 'Back to home'}<Arrow />
        </Link>
      </section>
    </div>
  );
}
