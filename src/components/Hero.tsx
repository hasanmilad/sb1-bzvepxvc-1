import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Hero() {
  const { language, t } = useLanguage();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-20 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-white text-blue-900 px-8 py-3 rounded-md font-semibold hover:bg-blue-50 transition-colors flex items-center justify-center"
              >
                {t('hero.contact')}
                {language === 'ar' ? <ArrowLeft className="mr-2" size={20} /> : <ArrowRight className="ml-2" size={20} />}
              </button>
              <button
                onClick={() => scrollToSection('services')}
                className="border-2 border-white text-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-blue-900 transition-colors"
              >
                {t('hero.services')}
              </button>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8">
              <div className="space-y-6">
                <div className={`flex items-start ${language === 'ar' ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
                  <div className="bg-white/20 rounded-full p-3">
                    <div className="w-6 h-6 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{t('hero.certified')}</h3>
                    <p className="text-blue-100">{t('hero.certified.desc')}</p>
                  </div>
                </div>
                <div className={`flex items-start ${language === 'ar' ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
                  <div className="bg-white/20 rounded-full p-3">
                    <div className="w-6 h-6 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{t('hero.expert')}</h3>
                    <p className="text-blue-100">{t('hero.expert.desc')}</p>
                  </div>
                </div>
                <div className={`flex items-start ${language === 'ar' ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
                  <div className="bg-white/20 rounded-full p-3">
                    <div className="w-6 h-6 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{t('hero.comprehensive')}</h3>
                    <p className="text-blue-100">{t('hero.comprehensive.desc')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
