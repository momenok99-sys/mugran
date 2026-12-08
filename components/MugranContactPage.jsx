'use client';

import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { businessIdentity } from '../lib/businessIdentity';
import { Arrow } from './EditorialPage';
import { InnerEditorial, EditorialTitle } from './InnerEditorial';
import { GlassImage } from './LiquidGlass';

const copy = {
  en: {
    title: ['Tell us what', "you're imagining."],
    intro: 'Tell us what you’re working on and where you’d like the studio to help.',
    direct: 'Get in touch',
    location: 'Dubai, United Arab Emirates',
    whatsapp: 'Message us on WhatsApp',
    labels: { name: 'Your name', company: 'Company', email: 'Email', phone: 'Phone (optional)', need: 'How can we help?', budget: 'Budget', timing: 'Timing (optional)', context: 'Tell us about the project' },
    services: ['Brand identity', 'Creative direction', 'Website design', 'UX/UI', 'Campaign production', 'Long-term creative partnership'],
    unsure: 'Still deciding',
    send: 'Open email draft',
    subject: 'New Mugran project',
    status: 'Your note is ready to send in your email app.',
  },
  ar: {
    title: ['أخبرنا عمّا', 'تتخيّله.'],
    intro: 'أخبرنا بما تعمل عليه وكيف يمكن لاستوديو مُقرن أن يساعدك.',
    direct: 'تواصل معنا',
    location: 'دبي، الإمارات العربية المتحدة',
    whatsapp: 'راسلنا على واتساب',
    labels: { name: 'اسمك', company: 'الشركة', email: 'البريد الإلكتروني', phone: 'الهاتف (اختياري)', need: 'كيف نساعدك؟', budget: 'الميزانية', timing: 'موعد البدء (اختياري)', context: 'أخبرنا عن المشروع' },
    services: ['الهوية البصرية', 'التوجيه الإبداعي', 'تصميم المواقع', 'تجربة المستخدم وواجهاته', 'إنتاج الحملات', 'شراكة إبداعية طويلة الأمد'],
    unsure: 'لم أحدّد بعد',
    send: 'افتح مسوّدة البريد',
    subject: 'مشروع جديد عبر مُقرن',
    status: 'رسالتك جاهزة للإرسال من تطبيق البريد.',
  },
};

export default function MugranContactPage() {
  const { lang } = useLanguage();
  const t = copy[lang];
  const [opened, setOpened] = useState(false);
  const { email, whatsapp } = businessIdentity;

  function submit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const body = Object.entries(t.labels).filter(([key]) => fields.get(key))
      .map(([key, label]) => `${label}: ${fields.get(key)}`).join('\n');
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <InnerEditorial variant="contact">
      <header className="folio-shell inner-hero contact-opening"><EditorialTitle lines={t.title} /><p>{t.intro}</p></header>
      <section className="folio-shell folio-contact">
        <div className="folio-contact-info">
          <h2>{t.direct}</h2>
          <p>{t.location}</p>
          <a href={`mailto:${email}`} dir="ltr">{email}</a>
          <a href={whatsapp.url} target="_blank" rel="noopener noreferrer">{t.whatsapp} <Arrow /></a>
          <GlassImage object="envelope" className="contact-glass" />
        </div>
        <form onSubmit={submit}>
          <label>{t.labels.name}<input name="name" autoComplete="name" required /></label>
          <label>{t.labels.company}<input name="company" autoComplete="organization" required /></label>
          <label>{t.labels.email}<input name="email" type="email" dir="ltr" autoComplete="email" required /></label>
          <label>{t.labels.phone}<input name="phone" type="tel" dir="ltr" autoComplete="tel" /></label>
          <label>{t.labels.need}<select name="need">{[t.unsure, ...t.services].map(option => <option key={option}>{option}</option>)}</select></label>
          <label>{t.labels.budget}<select name="budget">{[t.unsure, 'AED 5–10k', 'AED 10–20k', 'AED 20–40k', 'AED 40k+'].map(option => <option key={option}>{option}</option>)}</select></label>
          <label className="folio-field-wide">{t.labels.timing}<input name="timing" /></label>
          <label className="folio-field-wide">{t.labels.context}<textarea name="context" required rows={5} /></label>
          <div className="folio-submit">
            <button className="folio-button" type="submit">{t.send}<Arrow /></button>
            {opened && <p role="status">{t.status}</p>}
          </div>
        </form>
      </section>
    </InnerEditorial>
  );
}
