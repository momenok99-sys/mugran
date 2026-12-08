import { FiArrowUpRight } from 'react-icons/fi';
import { GlassObject } from './LiquidGlass';
import './BeyondOrdinary.css';

const content = {
  en: {
    headline: ["Let's build something", 'worth remembering.'],
    description: 'Your ambition. Our creative perspective.',
    action: 'Start a project',
  },
  ar: {
    headline: ['لنصنع شيئاً', 'يستحق أن يُتذكّر.'],
    description: 'طموحك، برؤيتنا الإبداعية.',
    action: 'ابدأ مشروعك',
  },
};

export default function BeyondOrdinary({ lang, onStart }) {
  const { headline, description, action } = content[lang];

  return (
    <section className="beyond-ordinary studio-bound" id="start-a-project" aria-labelledby="beyond-ordinary-title">
      <div className="beyond-scene" data-glass-scene>
        <div className="beyond-copy">
          <h2 id="beyond-ordinary-title">
            {headline.map((line, index) => (
              <span className="home-type-mask" key={line}>
                <span data-cta-line>{line}</span>{index < headline.length - 1 && ' '}
              </span>
            ))}
          </h2>
          <p>{description}</p>
          <span className="beyond-action-area" data-glass-magnet>
            <button className="beyond-action" type="button" onClick={() => onStart()}>
              {action}<span className="beyond-action-arrow" aria-hidden="true"><FiArrowUpRight /></span>
            </button>
          </span>
        </div>
        <GlassObject object="asterisk" />
        <GlassObject object="lightning" />
        <div className="beyond-sculpture" aria-hidden="true">
          <GlassObject object="panels" />
          <GlassObject object="plane" />
        </div>
      </div>
    </section>
  );
}
