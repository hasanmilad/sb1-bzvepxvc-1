import { Award, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Certificates() {
  const { language, t } = useLanguage();

  const certificates = [
    {
      titleKey: 'certificates.accreditation',
      subtitleKey: 'certificates.accreditation.subtitle',
      descriptionKey: 'certificates.accreditation.desc',
      file: '/certificates/شهادة_الاعتماد.pdf',
      icon: Award
    },
    {
      titleKey: 'certificates.iso',
      subtitleKey: 'certificates.iso.subtitle',
      descriptionKey: 'certificates.iso.desc',
      file: '/certificates/al_dewaniyah_inspection_&_conformity_co._9001_2.pdf',
      icon: Shield
    }
  ];

  return (
    <section id="certificates" className="py-20 bg-white" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('certificates.title')}
          </h2>
          <div className="w-20 h-1 bg-blue-900 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('certificates.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12 max-w-4xl mx-auto">
          {certificates.map((cert, index) => (
            <div key={index} className="bg-gray-50 rounded-lg p-8 hover:shadow-lg transition-shadow">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                <cert.icon className="text-blue-900" size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {t(cert.titleKey)}
              </h3>
              <div className="text-blue-900 font-semibold mb-4">
                {t(cert.subtitleKey)}
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {t(cert.descriptionKey)}
              </p>
              <a
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-900 text-white px-6 py-2 rounded-md font-medium hover:bg-blue-800 transition-colors"
              >
                {t('certificates.view')}
              </a>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-lg p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">{t('certificates.17020.title')}</h3>
            <p className="text-blue-100 mb-4 leading-relaxed">
              {t('certificates.17020.desc')}
            </p>
            <ul className="space-y-2 text-blue-100">
              <li>• {t('certificates.17020.1')}</li>
              <li>• {t('certificates.17020.2')}</li>
              <li>• {t('certificates.17020.3')}</li>
              <li>• {t('certificates.17020.4')}</li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">{t('certificates.9001.title')}</h3>
            <p className="text-gray-300 mb-4 leading-relaxed">
              {t('certificates.9001.desc')}
            </p>
            <ul className="space-y-2 text-gray-300">
              <li>• {t('certificates.9001.1')}</li>
              <li>• {t('certificates.9001.2')}</li>
              <li>• {t('certificates.9001.3')}</li>
              <li>• {t('certificates.9001.4')}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
