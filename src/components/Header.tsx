import { useState } from 'react';
import { Menu, X, Languages } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  return (
    <header className="fixed w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex justify-between items-center py-4 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
          <div className="flex items-center">
            <img
              src="/images/لقطة_الشاشة_2025-12-24_163558.png"
              alt={t('company.name')}
              className="h-16 w-auto object-contain"
            />
          </div>

          <nav className={`hidden md:flex items-center gap-8 ${language === 'ar' ? 'flex-row-reverse' : ''}`}>
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-900 font-medium transition-colors">
              {t('nav.home')}
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-900 font-medium transition-colors">
              {t('nav.about')}
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-900 font-medium transition-colors">
              {t('nav.services')}
            </button>
            <button onClick={() => scrollToSection('industries')} className="text-gray-700 hover:text-blue-900 font-medium transition-colors">
              {t('nav.industries')}
            </button>
            <button onClick={() => scrollToSection('certificates')} className="text-gray-700 hover:text-blue-900 font-medium transition-colors">
              {t('nav.certificates')}
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-900 font-medium transition-colors">
              {t('nav.contact')}
            </button>
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-blue-900 text-white rounded-md hover:opacity-90 transition-opacity font-medium"
            >
              <Languages size={18} />
              {language === 'ar' ? 'EN' : 'AR'}
            </button>
          </nav>

          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden pb-4">
            <nav className={`flex flex-col space-y-4 ${language === 'ar' ? 'items-end' : 'items-start'}`}>
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-blue-900 font-medium">
                {t('nav.home')}
              </button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-900 font-medium">
                {t('nav.about')}
              </button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-900 font-medium">
                {t('nav.services')}
              </button>
              <button onClick={() => scrollToSection('industries')} className="text-gray-700 hover:text-blue-900 font-medium">
                {t('nav.industries')}
              </button>
              <button onClick={() => scrollToSection('certificates')} className="text-gray-700 hover:text-blue-900 font-medium">
                {t('nav.certificates')}
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-900 font-medium">
                {t('nav.contact')}
              </button>
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-500 to-blue-900 text-white rounded-md hover:opacity-90 transition-opacity font-medium"
              >
                <Languages size={18} />
                {language === 'ar' ? 'English' : 'العربية'}
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
