import { MapPin, Phone, Mail } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Contact() {
  const { language, t } = useLanguage();

  return (
    <section id="contact" className="py-20 bg-gray-50" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('contact.title')}
          </h2>
          <div className="w-20 h-1 bg-blue-900 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
              <MapPin className="text-blue-900" size={28} />
            </div>
            <h3 className="font-bold text-xl text-gray-900 mb-4">{t('contact.location')}</h3>
            <p className="text-gray-600 mb-4 leading-relaxed">
              {t('contact.location.address')}<br />
              {t('contact.location.mosque')}<br />
              {t('contact.location.city')}
            </p>
            <a
              href="https://maps.app.goo.gl/S869fJrwCAV3sP4g6?g_st=ipc"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-blue-900 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-800 transition-colors"
            >
              {t('contact.location.map')}
            </a>
          </div>

          <div className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
              <Phone className="text-blue-900" size={28} />
            </div>
            <h3 className="font-bold text-xl text-gray-900 mb-4">{t('contact.phone')}</h3>
            <a
              href="tel:+218913583945"
              className="text-gray-600 hover:text-blue-900 transition-colors text-lg font-medium"
            >
              +218913583945
            </a>
          </div>

          <div className="bg-white rounded-lg p-8 text-center shadow-md hover:shadow-lg transition-shadow">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
              <Mail className="text-blue-900" size={28} />
            </div>
            <h3 className="font-bold text-xl text-gray-900 mb-4">{t('contact.email')}</h3>
            <a
              href="mailto:m.barhomeh@aletah.com"
              className="text-gray-600 hover:text-blue-900 transition-colors font-medium break-all"
            >
              m.barhomeh@aletah.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
