import { Shield, Target, Eye } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function About() {
  const { language, t } = useLanguage();

  return (
    <section id="about" className="py-20 bg-gray-50" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('about.title')}
          </h2>
          <div className="w-20 h-1 bg-blue-900 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('about.subtitle')}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
              <Target className="text-blue-900" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">{t('about.mission')}</h3>
            <p className="text-gray-600 leading-relaxed">
              {t('about.mission.desc')}
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
              <Eye className="text-blue-900" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">{t('about.vision')}</h3>
            <p className="text-gray-600 leading-relaxed">
              {t('about.vision.desc')}
            </p>
          </div>

          <div className="bg-white rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
              <Shield className="text-blue-900" size={32} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">{t('about.values')}</h3>
            <p className="text-gray-600 leading-relaxed">
              {t('about.values.desc')}
            </p>
          </div>
        </div>

        <div className="bg-blue-900 rounded-lg p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                {t('about.commitment')}
              </h3>
              <p className="text-blue-100 leading-relaxed mb-6">
                {t('about.commitment.desc1')}
              </p>
              <p className="text-blue-100 leading-relaxed">
                {t('about.commitment.desc2')}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-3xl font-bold mb-2">ISO/IEC</div>
                <div className="text-blue-100">17020:2012 {t('about.accredited')}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
                <div className="text-3xl font-bold mb-2">ISO</div>
                <div className="text-blue-100">9001:2015 {t('about.certified')}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 col-span-2">
                <div className="text-3xl font-bold mb-2">{language === 'ar' ? 'ليبيا' : 'Libya'}</div>
                <div className="text-blue-100">{t('about.location')}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
