'use client';

import { useLanguage } from '../context/LanguageContext';
import { creativePhoto, InnerEditorial, EditorialTitle, EditorialImage, EditorialCta } from './InnerEditorial';

const steps = [
  ['Understand', 'نفهم', 'Tell us what has changed in the business. We review the brand, the site and the way customers meet you today.', 'نبدأ بسماع ما تغيّر في شركتك. نراجع الهوية والموقع وكيف يتعرّف عليك العملاء اليوم.'],
  ['Define', 'نحدّد', 'Together we name the audience, the problem and the action we want the work to support.', 'نحدّد معك الجمهور والمشكلة والخطوة التي نريد أن يسهّلها التصميم.'],
  ['Distil', 'نكثّف الفكرة', 'We choose a creative direction and put it into words and images you can discuss with your team.', 'نختار اتجاهاً إبداعياً ونعبّر عنه بكلمات وصور يستطيع فريقك مناقشتها.'],
  ['Build', 'نصمّم ونبني', 'We develop the identity, website or campaign, sharing the work as there are decisions to make.', 'نطوّر الهوية أو الموقع أو الحملة ونشاركك مراحل التنفيذ عندما يحين وقت اتخاذ القرار.'],
  ['Activate', 'نطلق', 'We prepare the files, launch materials and guidance your team needs to put the work to use.', 'نجهّز الملفات ومواد الإطلاق والإرشادات التي يحتاجها فريقك لاستخدام ما صمّمناه.'],
];

const processPlates = [
  [creativePhoto(11), 'Portrait study used to explore audience perspective', 'دراسة بورتريه لاستكشاف منظور الجمهور'],
  [creativePhoto(18), 'A detail study in material and color', 'دراسة لتفاصيل الخامات والألوان'],
  ['/images/studies/blue-horse.webp', 'A visual direction study in silhouette and mist', 'دراسة للاتجاه البصري في الظلّ والضباب'],
  ['/images/studio/mobile-interface.jpg', 'Interface design study on a mobile screen', 'دراسة تصميم واجهة على شاشة جوال'],
  ['/images/studies/morning-training.webp', 'A finished frame from a sports campaign study', 'لقطة نهائية من دراسة حملة رياضية'],
];

export function Approach() {
  const { isRTL } = useLanguage();
  return (
    <InnerEditorial variant="approach">
      <header className="folio-shell inner-hero approach-hero">
        <EditorialTitle lines={isRTL ? ['العمل الجيد يبدأ', 'بأسئلة جيّدة.'] : ['Good work begins', 'with good questions.']} />
        <p>{isRTL ? 'من أول محادثة إلى الإطلاق، نختبر قراراتنا على ضوء الأسئلة التي بدأنا بها.' : 'From the first conversation to launch, we measure each decision against the questions we started with.'}</p>
      </header>
      <section className="folio-shell approach-sequence" aria-label={isRTL ? 'مراحل العمل' : 'Project stages'}>
        <div className="approach-sticky" aria-hidden="true">
          {processPlates.map(([src]) => <div data-step-plate key={src}><img src={src} alt="" loading="lazy" decoding="async" /></div>)}
        </div>
        <ol>{steps.map(([en, ar, bodyEn, bodyAr], i) => {
          const [src, alt, altAr] = processPlates[i];
          return <li key={en} data-inner-step>
            <span className="approach-number" aria-hidden="true" dir="ltr">0{i + 1}</span>
            <h2>{isRTL ? ar : en}</h2><p>{isRTL ? bodyAr : bodyEn}</p>
            <EditorialImage src={src} alt={isRTL ? altAr : alt} className="approach-inline" />
          </li>;
        })}</ol>
      </section>
      <EditorialCta />
    </InnerEditorial>
  );
}
