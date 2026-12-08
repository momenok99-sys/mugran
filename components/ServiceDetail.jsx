'use client';

import { useLanguage } from '../context/LanguageContext';
import { TextLink } from './EditorialPage';
import { servicesCopy } from './servicesData';
import { InnerEditorial, EditorialTitle, EditorialImage, EditorialCta, creativePhoto } from './InnerEditorial';
import ViewportFilm from './ViewportFilm';

const creativeServices = [
  ['Creative strategy', 'الاستراتيجية الإبداعية', 'Define the audience, the message and the response the work should invite.', 'نحدّد الجمهور والرسالة والاستجابة التي نريد أن يحرّكها العمل.'],
  ['Campaign concepts', 'أفكار الحملات', 'Find the idea that can hold a campaign together across channels.', 'نبتكر فكرة تجمع الحملة عبر قنواتها المختلفة.'],
  ['Art direction', 'التوجيه الفني', 'Choose the light, materials, styling and composition that give the idea a recognizable world.', 'نختار الضوء والخامات والتنسيق والتكوين لتأخذ الفكرة طابعها البصري.'],
  ['Product photography', 'تصوير المنتجات', 'Show the cut of the glass, the grain of the leather or the finish people want to see up close.', 'نُظهر تفاصيل الزجاج وملمس الجلد والتشطيبات التي تستحقّ نظرة قريبة.'],
  ['Fashion editorial', 'تصوير الأزياء', 'Build a visual story through casting, silhouette, styling and place.', 'نبني قصة بصرية عبر اختيار الأشخاص والملابس والتنسيق والمكان.'],
  ['Film and motion', 'الفيلم والحركة', 'Carry the same visual direction into moving images, from the first frame to the edit.', 'ننقل الاتجاه البصري نفسه إلى الصورة المتحرّكة، من الإطار الأول إلى المونتاج.'],
  ['Campaign production', 'إنتاج الحملات', 'Produce the assets and formats a launch needs. We use AI where it helps explore or produce an image.', 'ننتج مواد الإطلاق وصيغها، ونستخدم الذكاء الاصطناعي حيث يساعد في استكشاف الصورة أو إنتاجها.'],
];

function CreativeDirection({ ar }) {
  return (
    <>
      <header className="folio-shell inner-hero creative-title">
        <EditorialTitle lines={ar ? ['نصنع صوراً جميلة.', 'ونمنحها إحساساً.'] : ["We don't just make things look good.", 'We make them felt.']} />
      </header>
      <EditorialImage className="creative-opening" src={creativePhoto(7)} alt={ar ? 'لقطة سينمائية لامرأة في ممر زجاجي' : 'A woman in a glass corridor, framed in cool cinematic light'} priority />
      <section className="folio-shell creative-feature">
        <h2>{ar ? 'كل صورة تبدأ بوجهة نظر.' : 'Every image begins with a point of view.'}</h2>
        <p>{ar ? 'دراسات مستقلة من مُقرن في الأزياء والعطور والمجوهرات.' : 'Independent MUGRAN studies in fashion, fragrance and jewelry.'}</p>
        <EditorialImage className="creative-portrait" src={creativePhoto(17)} alt={ar ? 'أزياء بلون عاجي وسط مشهد صحراوي' : 'An ivory fashion silhouette in a desert landscape'} drift />
      </section>
      <section className="creative-objects folio-shell" aria-labelledby="creative-objects-title">
        <div className="creative-objects-copy">
          <h2 id="creative-objects-title">{ar ? 'الضوء يرسم المشهد.' : 'Light sets the scene.'}</h2>
          <p>{ar ? 'يكشف الضوء ملمس الخشب ولمعان الزجاج وتفاصيل المجوهرات. ومن هذه التفاصيل نبني أجواء الحملة.' : 'Light brings out the grain of wood, the cut of glass and the facets of a stone. Those details set the mood for the campaign.'}</p>
        </div>
        <div className="creative-collage" data-image-assembly="42">
          <EditorialImage className="creative-scent" src="/images/studies/scent-sculpture.webp" alt={ar ? 'عطر أنجلز شير بين قطع من الخشب' : 'An Angels’ Share fragrance bottle framed by sculptural wood'} assembly organic drift={1.8} />
          <EditorialImage className="creative-fashion" src={creativePhoto(12)} alt={ar ? 'بورتريه أزياء بإضاءة دافئة' : 'A fashion portrait in warm editorial light'} assembly drift={2.8} />
          <EditorialImage className="creative-jewels" src={creativePhoto(3)} alt={ar ? 'لقطة مقربة لمجوهرات خلف زجاج' : 'A close-up jewelry portrait through glass'} assembly organic drift={1.4} />
        </div>
      </section>
      <section className="creative-motion folio-shell" aria-labelledby="creative-motion-title">
        <h2 id="creative-motion-title">{ar ? 'رؤية واحدة. تعبيرات لا تنتهي.' : 'One vision. Endless expressions.'}</h2>
        <ViewportFilm poster={creativePhoto(2)} label={ar ? 'فيلم استوديو مُقرن' : 'MUGRAN studio film'} src={ar ? '/draft%202%20done.mp4' : '/eng%203%20.mp4'} />
      </section>
      <section className="folio-shell inner-capabilities creative-capabilities">
        <h2>{ar ? 'مساحات العمل.' : 'Ways to work.'}</h2>
        <div>{creativeServices.map(([name, nameAr, detail, detailAr]) => (
          <details key={name}><summary>{ar ? nameAr : name}</summary><p>{ar ? detailAr : detail}</p></details>
        ))}</div>
      </section>
    </>
  );
}

function BrandIdentity({ ar, service }) {
  const items = ar
    ? ['استراتيجية العلامة وتموضعها', 'التسمية والرسائل', 'الهوية البصرية', 'الخطوط', 'أنظمة الألوان', 'دليل الاستخدام', 'تطبيقات الهوية']
    : ['Strategy and positioning', 'Naming and messaging', 'Visual identity', 'Typography', 'Color systems', 'Brand guidelines', 'Brand applications'];
  return (
    <>
      <header className="inner-brand-hero"><div className="folio-shell inner-hero">
        <EditorialTitle lines={ar ? ['أكثر من شعار.', 'لغة متكاملة.'] : ['More than a logo.', 'A language.']} />
        <p>{service.body}</p>
      </div></header>
      <section className="folio-shell brand-specimen" aria-labelledby="brand-specimen-title">
        <div><h2 id="brand-specimen-title">{ar ? 'لغة مُقرن البصرية.' : 'MUGRAN’s own visual language.'}</h2>
          <p>{ar ? 'تجتمع خطوط Aeonik وCairo مع الأزرق والبحري والأبيض عبر اللغتين.' : 'Aeonik and Cairo sit alongside blue, navy and white across both languages.'}</p>
        </div>
        <div className="brand-specimen-board" data-flip-assembly aria-hidden="true">
          <div className="brand-specimen-mark" data-flip-piece><img src="/gr%20logo.svg" alt="" width="460" height="488" /></div>
          <div className="brand-specimen-type" data-flip-piece><span lang="en">Aa</span><span lang="ar">أب</span></div>
          <div className="brand-specimen-swatches" data-flip-piece><span /><span /><span /></div>
        </div>
      </section>
      <section className="folio-shell brand-spread">
        <EditorialImage src="/images/studio/identity-system.jpg" alt={service.imageAlts[0]} className="brand-spread-primary" reveal="left" />
        <div className="brand-spread-note">
          <h2>{ar ? 'من الفكرة إلى النظام.' : 'From idea to system.'}</h2>
          <p>{ar ? 'يحدّد التموضع ما يجب أن تعبّر عنه العلامة. ثم نختبر اللغة والخطوط والألوان على المطبوعات والواجهات لتعمل الهوية كنظام واحد.' : 'Positioning defines what the brand needs to say. We test language, typography and color across print and screens so the identity works as one system.'}</p>
        </div>
        <EditorialImage src="/images/studio/identity-layout.jpg" alt={service.imageAlts[1]} className="brand-spread-layout" reveal="right" />
      </section>
      <section className="inner-brand-scope"><div className="folio-shell inner-capabilities">
        <h2>{ar ? 'ممّ تتكوّن الهوية؟' : 'What gives it form.'}</h2>
        <ul className="inner-scope">{items.map(item => <li key={item}>{item}</li>)}</ul>
      </div></section>
    </>
  );
}

function WebDesign({ ar }) {
  const items = ar
    ? ['تصميم تجربة وواجهة المستخدم', 'تطوير المواقع', 'تطبيقات الجوال', 'تجارب التجارة الإلكترونية', 'المنتجات الرقمية']
    : ['UI/UX design', 'Website development', 'Mobile applications', 'E-commerce experiences', 'Digital products'];
  return (
    <>
      <header className="folio-shell inner-hero digital-hero">
        <EditorialTitle lines={ar ? ['تجارب رقمية.', 'صُمّمت لهدف.'] : ['Digital experiences.', 'Designed with purpose.']} />
        <p>{ar ? 'نصمّم ونطوّر مواقع وتطبيقات ومنتجات رقمية تربط أهداف العمل بتجارب مفيدة لمن يستخدمها.' : 'We design and develop websites, applications and digital products that connect business goals with meaningful user experiences.'}</p>
      </header>
      <section className="folio-shell web-showcase" aria-label={ar ? 'دراسات في التصميم الرقمي' : 'Digital design studies'}>
        <EditorialImage className="web-laptop" src="/images/studio/mugran-laptop-blue-rocks.webp" alt={ar ? 'تصميم موقع مقرن على حاسوب فوق صخور مضاءة بالأزرق' : 'MUGRAN website artwork on a laptop atop blue-lit rocks'} priority reveal="left" perspective />
        <div className="web-showcase-copy">
          <h2>{ar ? 'من أول نقرة إلى الاستخدام اليومي.' : 'From the first click to everyday use.'}</h2>
          <p>{ar ? 'نرتّب المعلومات ونختبر طريقة التنقّل لتسهيل الخطوة التالية، سواء كان المستخدم يتسوّق أو يبدأ باستخدام تطبيق.' : 'We structure information and test navigation around what people need to do next, from finding a product to using an app.'}</p>
        </div>
        <EditorialImage className="web-app" src="/images/studio/fazzaa-app.webp" alt={ar ? 'هوية تطبيق فزعة على شاشة جوال بإضاءة برتقالية' : 'Fazzaa mobile app identity on an orange-lit phone'} reveal="right" perspective />
      </section>
      <section className="folio-shell inner-capabilities">
        <h2>{ar ? 'من البحث إلى الإطلاق.' : 'From research to release.'}</h2>
        <ul className="inner-scope">{items.map(item => <li key={item}>{item}</li>)}</ul>
      </section>
    </>
  );
}

export default function ServiceDetail({ type }) {
  const { lang, isRTL: ar } = useLanguage();
  const service = servicesCopy[lang].find(item => item.key === type);
  const narratives = { creative: CreativeDirection, brand: BrandIdentity, web: WebDesign };
  const Narrative = narratives[type];
  return (
    <InnerEditorial variant={type}>
      <article aria-label={service.name}>
        <Narrative ar={ar} lang={lang} service={service} />
        <EditorialCta linkToApproach />
        <div className="folio-shell inner-back"><TextLink href={`/${lang}/services`}>{ar ? 'كل الخدمات' : 'All services'}</TextLink></div>
      </article>
    </InnerEditorial>
  );
}
