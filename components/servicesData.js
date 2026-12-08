export const serviceImages = {
  brand: ['identity-system', 'identity-layout'],
  web: ['mobile-interface', 'digital-editorial'],
  creative: ['fragrance-direction', 'fragrance-still'],
};

export const servicesCopy = {
  en: [
    {
      key: 'brand',
      name: 'Brand identity',
      body: 'We find what makes a business recognisable, then put it into words, type, colour and an identity your team can use.',
      capabilities: ['Brand strategy and positioning', 'Naming and brand language', 'Visual identity', 'Packaging and print', 'Identity guidelines', 'Company profiles and presentations'],
      when: ['Your business has outgrown its identity.', 'You are preparing to enter a new market.', 'Different teams present the same brand in different ways.'],
      imageAlts: ['Cobalt identity cards over an open brand manual', 'Identity manual with examples of typography and page layout'],
    },
    {
      key: 'web',
      name: 'Web & digital',
      body: 'We design and build bilingual websites and digital products around the people who use them, from their first visit to their next step.',
      capabilities: ['Website design and development', 'User research and experience design', 'Interface design', 'Mobile and web applications', 'Landing pages', 'Product and SaaS interfaces'],
      when: ['A new visitor struggles to understand what you offer.', 'Your Arabic experience feels like an afterthought.', 'The site makes enquiries harder than they need to be.'],
      imageAlts: ['Mobile interface on a cobalt and silver surface', 'Digital publication layout with photography and editorial typography'],
    },
    {
      key: 'creative',
      name: 'Creative direction',
      body: 'We shape the idea behind a campaign, then direct the imagery, motion and launch material that carry it into the world.',
      capabilities: ['Campaign concepts', 'Art direction', 'AI-powered creative production', 'Product imagery and CGI', 'Motion design', 'Marketing and growth', 'Launch campaigns'],
      when: ['A new product needs a launch concept.', 'Your campaign assets pull in different directions.', 'You want to show a familiar product in a fresh light.'],
      imageAlts: ['A set of blue fragrance bottles arranged on reflective stone', 'Blue fragrance bottle nestled in a folded dark material'],
    },
  ],
  ar: [
    {
      key: 'brand',
      name: 'الهوية البصرية',
      body: 'نحدّد ما يميّز شركتك، ثم نترجمه إلى لغة وخطوط وألوان وهوية يستطيع فريقك استخدامها كل يوم.',
      capabilities: ['استراتيجية العلامة وتموضعها', 'التسمية ولغة العلامة', 'تصميم الهوية البصرية', 'العبوات والمطبوعات', 'دليل استخدام الهوية', 'ملفات الشركات والعروض'],
      when: ['تطوّرت شركتك وأصبحت هويتها قديمة.', 'تستعد لدخول سوق جديد.', 'تختلف طريقة تقديم علامتك من فريق إلى آخر.'],
      imageAlts: ['بطاقات هوية زرقاء فوق دليل مطبوع للعلامة', 'صفحات من دليل الهوية تعرض الخطوط وتنسيق المحتوى'],
    },
    {
      key: 'web',
      name: 'المواقع والتجارب الرقمية',
      body: 'نصمّم ونطوّر مواقع ومنتجات رقمية بالعربية والإنجليزية حول احتياجات من يستخدمها، من الزيارة الأولى إلى الخطوة التالية.',
      capabilities: ['تصميم المواقع وتطويرها', 'أبحاث المستخدم وتصميم التجربة', 'تصميم الواجهات', 'تطبيقات الويب والجوال', 'صفحات الهبوط', 'واجهات المنتجات والمنصات'],
      when: ['يصعب على الزائر الجديد فهم ما تقدّمه.', 'تحتاج النسخة العربية من الموقع إلى عناية أكبر.', 'يواجه عملاؤك صعوبة في الوصول إليك عبر الموقع.'],
      imageAlts: ['واجهة تطبيق جوال على سطح أزرق وفضّي', 'تصميم مجلة رقمية يجمع الصور وخطوط العناوين'],
    },
    {
      key: 'creative',
      name: 'التوجيه الإبداعي',
      body: 'نطوّر فكرة الحملة، ثم نوجّه الصور والحركة ومواد الإطلاق التي ستقدّمها للجمهور.',
      capabilities: ['ابتكار أفكار الحملات', 'التوجيه الفني', 'الإنتاج الإبداعي بالذكاء الاصطناعي', 'صور المنتجات والتصوير ثلاثي الأبعاد', 'تصميم الحركة', 'التسويق والنمو', 'حملات الإطلاق'],
      when: ['يحتاج منتج جديد إلى فكرة إطلاق.', 'تبدو مواد الحملة متباعدة بصرياً.', 'تريد تقديم منتج مألوف من زاوية جديدة.'],
      imageAlts: ['مجموعة زجاجات عطر زرقاء على حجر لامع', 'زجاجة عطر زرقاء بين طيّات داكنة'],
    },
  ],
};

export const serviceArt = (key, index) => `/images/studio/${serviceImages[key][index]}.jpg`;
