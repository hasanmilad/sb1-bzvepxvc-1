import { Wheat, Zap, Factory, Ship, Building2, Truck } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Industries() {
  const { language, t } = useLanguage();

  const industries = [
    {
      icon: Wheat,
      titleKey: 'industries.agriculture',
      descriptionKey: 'industries.agriculture.desc'
    },
    {
      icon: Zap,
      titleKey: 'industries.oil',
      descriptionKey: 'industries.oil.desc'
    },
    {
      icon: Factory,
      titleKey: 'industries.manufacturing',
      descriptionKey: 'industries.manufacturing.desc'
    },
    {
      icon: Ship,
      titleKey: 'industries.trade',
      descriptionKey: 'industries.trade.desc'
    },
    {
      icon: Building2,
      titleKey: 'industries.construction',
      descriptionKey: 'industries.construction.desc'
    },
    {
      icon: Truck,
      titleKey: 'industries.transport',
      descriptionKey: 'industries.transport.desc'
    }
  ];

  return (
    <section id="industries" className="py-20 bg-gray-50" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('industries.title')}
          </h2>
          <div className="w-20 h-1 bg-blue-900 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('industries.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-all hover:-translate-y-1 duration-300"
            >
              <div className="bg-blue-900 text-white rounded-lg w-14 h-14 flex items-center justify-center mb-6">
                <industry.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {t(industry.titleKey)}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {t(industry.descriptionKey)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-blue-900 rounded-lg p-8 md:p-12 text-white text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            {t('industries.partner')}
          </h3>
          <p className="text-blue-100 max-w-3xl mx-auto mb-8 leading-relaxed">
            {t('industries.partner.desc')}
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-white text-blue-900 px-8 py-3 rounded-md font-semibold hover:bg-blue-50 transition-colors inline-block"
          >
            {t('industries.quote')}
          </button>
        </div>
      </div>
    </section>
  );
}
