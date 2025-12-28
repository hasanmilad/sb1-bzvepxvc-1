import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { language, t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-white" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">{t('company.name')}</h3>
            <p className="text-gray-400 mb-4 leading-relaxed">
              {t('footer.description')}
            </p>
            <div className="text-sm text-gray-400">
              <p>{t('footer.accredited')}</p>
              <p>{t('footer.certified')}</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">{t('footer.quicklinks')}</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition-colors"
                >
                  {t('nav.about')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition-colors"
                >
                  {t('nav.services')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('industries')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition-colors"
                >
                  {t('nav.industries')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => document.getElementById('certificates')?.scrollIntoView({ behavior: 'smooth' })}
                  className="hover:text-white transition-colors"
                >
                  {t('nav.certificates')}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">{t('footer.contactinfo')}</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>{t('contact.location.address')}</li>
              <li>{t('contact.location.city')}</li>
              <li className="pt-2">+218913583945</li>
              <li>+218912502222</li>
              <li className="pt-2">m.barhomeh@aletah.com</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
          <p>{t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
