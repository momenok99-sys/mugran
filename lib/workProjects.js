const image = (slug, name, en, ar) => ({ src: `/images/projects/${slug}/${name}.webp`, alt: { en, ar } });

// Vercel's first successful production release of these three films (GitHub deployment 8389121597).
const decemberFilmRelease = '2026-12-08T19:32:28Z';

export const workProjects = [
  {
    slug: 'savy',
    title: { en: 'SAVY', ar: 'سافي' },
    discipline: { en: 'Fragrance campaign', ar: 'حملة عطر' },
    description: {
      en: "A fragrance-led creative exploration, translating the product's identity into a distinctive visual atmosphere through art direction, composition and cinematic production.",
      ar: 'رؤية إبداعية تنطلق من هوية العطر وتحولها إلى عالم بصري مميز يجمع بين الإخراج الفني والتكوين والإنتاج السينمائي.',
    },
    reference: image('savy', 'reference', 'Original SAVY Inspiro-Sleek fragrance bottle', 'زجاجة عطر إنسبيرو سليك الأصلية من سافي'),
    visuals: [
      image('savy', 'fragrance-silk', 'Amber SAVY fragrance against billowing peach silk', 'عطر سافي الكهرماني أمام حرير خوخي متموّج'),
      image('savy', 'fragrance-fashion', 'A model holds the SAVY bottle against peach fabric', 'عارضة تحمل زجاجة سافي أمام قماش خوخي'),
    ],
    film: {
      src: '/videos/projects/savy.mp4', aspect: '9 / 16', durationSeconds: 21.208, uploadDate: decemberFilmRelease,
      title: { en: 'SAVY Inspiro-Sleek fragrance film', ar: 'فيلم عطر إنسبيرو سليك من سافي' },
      description: {
        en: 'Close-ups of the amber Inspiro-Sleek bottle alternate with a model in peach silk in this independent fragrance film.',
        ar: 'تتناوب لقطات مقرّبة لزجاجة إنسبيرو سليك الكهرمانية مع مشاهد لعارضة ترتدي حريراً خوخياً في هذا الفيلم المستقل عن العطر.',
      },
    },
  },
  {
    slug: 'caleums',
    title: { en: 'Caleums', ar: 'كاليومز' },
    discipline: { en: 'Fine jewellery', ar: 'مجوهرات فاخرة' },
    description: {
      en: 'A fine jewellery creative exploration focused on craftsmanship, material detail, light and visual storytelling.',
      ar: 'رؤية إبداعية للمجوهرات الفاخرة تبرز تفاصيل الصنعة والخامات والإضاءة من خلال سرد بصري متكامل.',
    },
    visuals: [
      image('caleums', 'shooting-star-still', 'The Caleums Shooting Star jewellery cover on a pink WHOOP strap against blue', 'قطعة شوتينغ ستار من كاليومز على سوار ووب وردي أمام خلفية زرقاء'),
      image('caleums', 'shooting-star-detail', 'Close view of the Shooting Star jewellery cover worn on the wrist', 'لقطة مقرّبة لقطعة شوتينغ ستار على المعصم'),
    ],
    film: {
      src: '/videos/projects/caleums.mp4', aspect: '9 / 16', durationSeconds: 14.397, uploadDate: decemberFilmRelease,
      title: { en: 'Caleums Shooting Star jewellery film', ar: 'فيلم مجوهرات شوتينغ ستار من كاليومز' },
      description: {
        en: 'An independent jewellery film showing the Shooting Star cover on a pink WHOOP strap, from close-ups of its stones to an athlete wearing it outdoors.',
        ar: 'فيلم مستقل يتتبع قطعة شوتينغ ستار على سوار ووب وردي، من لقطات مقرّبة لأحجارها إلى مشاهد لرياضية ترتديها في الهواء الطلق.',
      },
    },
  },
  {
    slug: 'angels-share',
    title: { en: 'Angels’ Share by Kilian', ar: 'أنجلز شير من كيليان' },
    discipline: { en: 'Fragrance concept', ar: 'مفهوم إبداعي لعطر' },
    description: {
      en: 'From a single product reference to a cinematic fragrance concept, shaped through atmosphere, lighting and creative direction.',
      ar: 'من صورة مرجعية واحدة للعطر إلى مفهوم إعلاني سينمائي، صاغته الأجواء والإضاءة والرؤية الإبداعية.',
    },
    reference: image('angels-share', 'reference', 'Original Angels’ Share by Kilian bottle with a faceted cap and gold label', 'الزجاجة الأصلية لعطر أنجلز شير من كيليان بغطاء مشغول وملصق ذهبي'),
    visuals: [
      image('angels-share', 'held-fragrance', 'Gloved hands hold the Kilian bottle against dark fabric and gold trim', 'يدان بقفازين تحملان عطر كيليان أمام قماش داكن وحواف ذهبية'),
      image('angels-share', 'silver-tray', 'The Kilian bottle and brown gloves on a silver tray in sunlight', 'عطر كيليان وقفازان بنيّان على صينية فضيّة تحت ضوء الشمس'),
    ],
  },
  {
    slug: 'handbag',
    title: { en: 'Handbag', ar: 'حقيبة يد' },
    headline: { en: ['One product.', 'A new perspective.'], ar: ['منتج واحد.', 'منظور جديد.'] },
    discipline: { en: 'Creative campaign', ar: 'حملة إبداعية' },
    description: {
      en: "Starting with a single product image from the brand's website, we developed a creative campaign concept with a distinctive visual direction while preserving the original product identity.",
      ar: 'انطلاقاً من صورة واحدة للمنتج من موقع العلامة التجارية، طورنا مفهوماً إبداعياً لحملة بصرية متكاملة مع الحفاظ على هوية المنتج وتفاصيله الأصلية.',
    },
    reference: image('handbag', 'reference', 'Six reference views of the dark green handbag, including hardware and stitching', 'ست زوايا مرجعية للحقيبة الخضراء الداكنة مع تفاصيل القطع المعدنية والخياطة'),
    wideReference: true,
    visuals: [
      image('handbag', 'garden-portrait', 'A woman sits beside a dark green handbag in a garden with white flowers', 'امرأة تجلس بجانب حقيبة خضراء داكنة وسط أزهار بيضاء'),
      image('handbag', 'interior-still', 'The same dark green handbag in sunlight on a rust-colored chair', 'الحقيبة الخضراء نفسها على كرسي بلون الصدأ في ضوء الشمس'),
    ],
    film: {
      src: '/videos/projects/handbag.mp4', aspect: '560 / 750', durationSeconds: 4.064, uploadDate: decemberFilmRelease,
      title: { en: 'Handbag campaign film', ar: 'فيلم حملة حقيبة اليد' },
      description: {
        en: 'A short fashion study of a dark green handbag beside a model reclining on a sunlit lawn.',
        ar: 'دراسة بصرية قصيرة لحقيبة يد خضراء داكنة بجوار عارضة تستلقي على عشب تضيئه الشمس.',
      },
    },
  },
];

export const campaignFilmProjects = workProjects.filter(project => project.film);

export function findWorkProject(slug) {
  return workProjects.find(project => project.slug === slug);
}
