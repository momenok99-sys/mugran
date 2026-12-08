'use client';

import { useEffect, useRef, useState } from 'react';
import { FiArrowUpRight, FiX } from 'react-icons/fi';
import { useLanguage } from '../context/LanguageContext';
import { businessIdentity } from '../lib/businessIdentity';
import './ProjectModal.css';

const content = {
  en: {
    title: 'Start a project',
    context: 'What are you working on?',
    placeholder: 'A new identity, a website, an upcoming campaign…',
    help: 'What do you need?', contact: 'Your details', budget: 'Approximate budget', timing: 'When would you like to start?',
    name: 'Name', company: 'Company', email: 'Email', phone: 'Phone or WhatsApp',
    submit: 'Open email draft', reassurance: 'Your brief opens in your email app.',
    successTitle: 'Your brief is ready', successCopy: 'Review the draft in your email app and send it to our studio.', reopen: 'Open the email draft again', close: 'Close', optional: 'optional',
    errors: { change: 'Tell us a little about the project.', name: 'Enter your name.', email: 'Enter a valid email address.' },
    serviceOptions: [['brand', 'Brand identity'], ['web', 'Web design'], ['creative', 'Creative direction'], ['ongoing', 'Ongoing creative support'], ['unsure', 'Still exploring']],
    budgetOptions: [['5-10', 'AED 5–10K'], ['10-20', 'AED 10–20K'], ['20-40', 'AED 20–40K'], ['40+', 'AED 40K+'], ['unsure', 'Undecided']],
    timingOptions: [['asap', 'As soon as possible'], ['month', 'Within a month'], ['months', 'In 1–3 months'], ['exploring', 'Still exploring']],
  },
  ar: {
    title: 'ابدأ مشروعك',
    context: 'ما المشروع الذي تعمل عليه؟',
    placeholder: 'هوية جديدة، موقع إلكتروني، حملة قادمة…',
    help: 'ماذا تحتاج؟', contact: 'بياناتك', budget: 'الميزانية التقريبية', timing: 'متى ترغب في البدء؟',
    name: 'الاسم', company: 'الشركة', email: 'البريد الإلكتروني', phone: 'الهاتف أو واتساب',
    submit: 'افتح مسودة البريد', reassurance: 'تفتح تفاصيل المشروع في تطبيق بريدك.',
    successTitle: 'مسودة مشروعك جاهزة', successCopy: 'راجع المسودة في تطبيق بريدك وأرسلها إلى الاستوديو.', reopen: 'افتح مسودة البريد مجدداً', close: 'إغلاق', optional: 'اختياري',
    errors: { change: 'أخبرنا قليلاً عن المشروع.', name: 'أدخل اسمك.', email: 'أدخل بريداً إلكترونياً صالحاً.' },
    serviceOptions: [['brand', 'الهوية البصرية'], ['web', 'تصميم المواقع'], ['creative', 'التوجيه الإبداعي'], ['ongoing', 'دعم إبداعي مستمر'], ['unsure', 'ما زلت أستكشف']],
    budgetOptions: [['5-10', '٥–١٠ آلاف درهم'], ['10-20', '١٠–٢٠ ألف درهم'], ['20-40', '٢٠–٤٠ ألف درهم'], ['40+', 'أكثر من ٤٠ ألف درهم'], ['unsure', 'لم أحدد بعد']],
    timingOptions: [['asap', 'في أقرب وقت'], ['month', 'خلال شهر'], ['months', 'خلال شهر إلى ثلاثة أشهر'], ['exploring', 'ما زلت أستكشف']],
  },
};

function Choices({ options, value, onChange }) {
  return <div className="project-choices">{options.map(([id, label]) => (
    <button type="button" key={id} onClick={() => onChange(id)} aria-pressed={Array.isArray(value) ? value.includes(id) : id === value}>{label}</button>
  ))}</div>;
}

function ProjectEnquiry({ lang, close, challenge }) {
  const t = content[lang];
  const isRTL = lang === 'ar';
  const [services, setServices] = useState(() => t.serviceOptions.some(([id]) => id === challenge) ? [challenge] : []);
  const [budget, setBudget] = useState('');
  const [timing, setTiming] = useState('');
  const [draft, setDraft] = useState('');
  const [errors, setErrors] = useState({});
  const dialog = useRef(null);
  const success = useRef(null);

  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);
  useEffect(() => { if (draft) success.current?.focus(); }, [draft]);

  const toggleService = (value) => {
    setServices((current) => {
      if (value === 'unsure') return current.includes(value) ? [] : ['unsure'];
      const selected = current.filter((item) => item !== 'unsure');
      return selected.includes(value) ? selected.filter((item) => item !== value) : [...selected, value];
    });
  };
  const submit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const invalid = {};
    if (!data.get('change')?.trim()) invalid.change = t.errors.change;
    if (!data.get('name')?.trim()) invalid.name = t.errors.name;
    if (!data.get('email')?.trim() || !form.elements.email.validity.valid) invalid.email = t.errors.email;
    setErrors(invalid);
    if (Object.keys(invalid).length) {
      form.elements[Object.keys(invalid)[0]].focus();
      return;
    }

    const labelFor = (options, value) => options.find(([id]) => id === value)?.[1];
    const lines = [
      [t.name, data.get('name')], [t.company, data.get('company')], [t.email, data.get('email')], [t.phone, data.get('phone')],
      [t.context, data.get('change')], [t.help, services.map((id) => labelFor(t.serviceOptions, id)).join(isRTL ? '، ' : ', ')],
      [t.budget, labelFor(t.budgetOptions, budget)], [t.timing, labelFor(t.timingOptions, timing)],
    ];
    const message = lines.filter(([, value]) => value).map(([key, value]) => key + '\n' + value).join('\n\n');
    const subject = isRTL ? 'مشروع جديد مع مُقرن' : 'New project with Mugran';
    const url = 'mailto:' + businessIdentity.email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message);
    setDraft(url);
    window.location.href = url;
  };

  const field = (name, required = false) => ({
    name, id: 'project-' + name, required,
    'aria-invalid': errors[name] ? true : undefined, 'aria-describedby': errors[name] ? 'project-error-' + name : undefined,
    onChange: () => { if (errors[name]) setErrors((current) => ({ ...current, [name]: undefined })); },
  });
  const error = (name) => errors[name] && <span role="alert" className="project-error" id={'project-error-' + name}>{errors[name]}</span>;

  return (
    <dialog ref={dialog} className="project-modal" dir={isRTL ? 'rtl' : 'ltr'} aria-labelledby="project-title"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => { if (event.target === dialog.current) close(); }}>
      <div className="project-panel">
        <header className="project-header">
          <h2 id="project-title">{t.title}</h2>
          <button type="button" className="project-close" autoFocus onClick={close} aria-label={t.close}><FiX aria-hidden="true" /></button>
        </header>
        {draft ? (
          <section className="project-success" ref={success} tabIndex={-1}>
            <h3>{t.successTitle}</h3><p>{t.successCopy}</p><a href={draft}>{t.reopen}</a>
          </section>
        ) : (
          <form onSubmit={submit} noValidate className="project-form">
            <div className="project-field">
              <label htmlFor="project-change">{t.context} *</label>
              <textarea {...field('change', true)} rows={3} placeholder={t.placeholder} />
              {error('change')}
            </div>
            <fieldset><legend>{t.help}</legend><Choices options={t.serviceOptions} value={services} onChange={toggleService} /></fieldset>
            <fieldset>
              <legend>{t.contact}</legend>
              <div className="project-contact-grid">
                {[['name', 'text', 'name'], ['company', 'text', 'organization'], ['email', 'email', 'email'], ['phone', 'tel', 'tel']].map(([name, type, autoComplete]) => {
                  const required = name === 'name' || name === 'email';
                  return <div key={name} className="project-field">
                    <label htmlFor={'project-' + name}>{t[name]}{required ? ' *' : ''}</label>
                    <input {...field(name, required)} type={type} autoComplete={autoComplete} dir={name === 'phone' || name === 'email' ? 'ltr' : undefined} />
                    {error(name)}
                  </div>;
                })}
              </div>
            </fieldset>
            <fieldset><legend>{t.budget} <span>({t.optional})</span></legend><Choices options={t.budgetOptions} value={budget} onChange={setBudget} /></fieldset>
            <fieldset><legend>{t.timing} <span>({t.optional})</span></legend><Choices options={t.timingOptions} value={timing} onChange={setTiming} /></fieldset>
            <div className="project-submit"><button type="submit">{t.submit}<FiArrowUpRight aria-hidden="true" /></button><p>{t.reassurance}</p></div>
          </form>
        )}
      </div>
    </dialog>
  );
}

export default function ProjectModal() {
  const { lang, isModalOpen, closeProjectModal, activeChallenge } = useLanguage();
  return isModalOpen ? <ProjectEnquiry lang={lang} close={closeProjectModal} challenge={activeChallenge} /> : null;
}