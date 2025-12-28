import { ClipboardCheck, TestTube, Award, Briefcase } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Services() {
  const { language, t } = useLanguage();

  const services = [
    {
      icon: ClipboardCheck,
      titleKey: 'services.inspection',
      descriptionKey: 'services.inspection.desc',
      items: [
        'services.inspection.1',
        'services.inspection.2',
        'services.inspection.3',
        'services.inspection.4'
      ]
    },
    {
      icon: TestTube,
      titleKey: 'services.testing',
      descriptionKey: 'services.testing.desc',
      items: [
        'services.testing.1',
        'services.testing.2',
        'services.testing.3',
        'services.testing.4'
      ]
    },
    {
      icon: Award,
      titleKey: 'services.certification',
      descriptionKey: 'services.certification.desc',
      items: [
        'services.certification.1',
        'services.certification.2',
        'services.certification.3',
        'services.certification.4'
      ]
    },
    {
      icon: Briefcase,
      titleKey: 'services.consulting',
      descriptionKey: 'services.consulting.desc',
      items: [
        'services.consulting.1',
        'services.consulting.2',
        'services.consulting.3',
        'services.consulting.4'
      ]
    }
  ];

  return (
    <section id="services" className="py-20 bg-white" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('services.title')}
          </h2>
          <div className="w-20 h-1 bg-blue-900 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('services.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 rounded-lg w-16 h-16 flex items-center justify-center mb-6">
                <service.icon className="text-blue-900" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {t(service.titleKey)}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {t(service.descriptionKey)}
              </p>
              <ul className="space-y-3">
                {service.items.map((itemKey, idx) => (
                  <li key={idx} className={`flex items-start ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                    <div className={`w-1.5 h-1.5 bg-blue-900 rounded-full mt-2 flex-shrink-0 ${language === 'ar' ? 'ml-3' : 'mr-3'}`}></div>
                    <span className="text-gray-700">{t(itemKey)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 mb-16">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              {t('services.field.title')}
            </h3>
            <div className="w-20 h-1 bg-orange-500 mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('services.field.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
              <img
                src="/images/صورة_واتساب_بتاريخ_2025-12-24_في_10.50.28_518edccb.jpg"
                alt={t('services.field.industrial')}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className={`absolute bottom-0 ${language === 'ar' ? 'right-0 left-0' : 'left-0 right-0'} p-4`}>
                  <h4 className="text-white font-bold text-lg">{t('services.field.industrial')}</h4>
                  <p className="text-blue-100 text-sm">{t('services.field.coils')}</p>
                </div>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
              <img
                src="/images/صورة_واتساب_بتاريخ_2025-12-24_في_10.50.41_0c6c99c8.jpg"
                alt={t('services.field.heavy')}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className={`absolute bottom-0 ${language === 'ar' ? 'right-0 left-0' : 'left-0 right-0'} p-4`}>
                  <h4 className="text-white font-bold text-lg">{t('services.field.heavy')}</h4>
                  <p className="text-blue-100 text-sm">{t('services.field.cranes')}</p>
                </div>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
              <img
                src="/images/صورة_واتساب_بتاريخ_2025-12-24_في_10.50.54_e70027f9.jpg"
                alt={t('services.field.warehouses')}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className={`absolute bottom-0 ${language === 'ar' ? 'right-0 left-0' : 'left-0 right-0'} p-4`}>
                  <h4 className="text-white font-bold text-lg">{t('services.field.warehouses')}</h4>
                  <p className="text-blue-100 text-sm">{t('services.field.storage')}</p>
                </div>
              </div>
            </div>
            <div className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
              <img
                src="/images/صورة_واتساب_بتاريخ_2025-12-24_في_10.51.57_6205726e.jpg"
                alt={t('services.field.247')}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className={`absolute bottom-0 ${language === 'ar' ? 'right-0 left-0' : 'left-0 right-0'} p-4`}>
                  <h4 className="text-white font-bold text-lg">{t('services.field.247')}</h4>
                  <p className="text-blue-100 text-sm">{t('services.field.continuous')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-gray-50 rounded-lg p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
            {t('services.scope.title')}
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">{t('services.scope.food')}</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• {t('services.scope.food.1')}</li>
                <li>• {t('services.scope.food.2')}</li>
                <li>• {t('services.scope.food.3')}</li>
                <li>• {t('services.scope.food.4')}</li>
                <li>• {t('services.scope.food.5')}</li>
                <li>• {t('services.scope.food.6')}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">{t('services.scope.industrial')}</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• {t('services.scope.industrial.1')}</li>
                <li>• {t('services.scope.industrial.2')}</li>
                <li>• {t('services.scope.industrial.3')}</li>
                <li>• {t('services.scope.industrial.4')}</li>
                <li>• {t('services.scope.industrial.5')}</li>
                <li>• {t('services.scope.industrial.6')}</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">{t('services.scope.petroleum')}</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• {t('services.scope.petroleum.1')}</li>
                <li>• {t('services.scope.petroleum.2')}</li>
                <li>• {t('services.scope.petroleum.3')}</li>
                <li>• {t('services.scope.petroleum.4')}</li>
                <li>• {t('services.scope.petroleum.5')}</li>
                <li>• {t('services.scope.petroleum.6')}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
