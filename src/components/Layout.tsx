import React, { useState, useEffect } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Twitter, Menu, X, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Layout() {
  const location = useLocation();
  const isHome = location.pathname === '/';

  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t, i18n } = useTranslation();

  // Sync dir and lang with i18n
  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  const toggleLanguage = () => {
    i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar');
  };

  // Scroll to top on route change
  useEffect(() => {
    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 10);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => { document.body.style.overflow = 'auto'; };
  }, [isMobileMenuOpen]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900 flex flex-col">
      <header className={`fixed top-0 left-0 right-0 z-50 w-full px-6 md:px-16 rounded-b-[2rem] transition-all duration-300 ${scrolled || isMobileMenuOpen
        ? 'py-4 bg-white/95 backdrop-blur-lg shadow-[0_4px_30px_rgba(0,0,0,0.05)] border-b border-slate-100 text-slate-900'
        : `py-6 border-b border-transparent ${isHome ? 'bg-transparent text-white' : 'bg-white/95 backdrop-blur-lg shadow-sm text-slate-900'}`
        }`}>
        <div className="flex justify-between items-center w-full max-w-[1400px] mx-auto relative z-50">
          <Link to="/" className="font-display font-bold text-2xl flex items-center gap-3">
            <span className="tracking-widest">{t('site_name')}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-10 text-sm font-medium tracking-wide">
            <Link to="/car-rental" className={`relative group transition-colors px-2 py-1 ${scrolled || !isHome ? 'hover:text-[#b0764d]' : 'hover:text-white/80'}`}>
              {t('car_rental')}
              <span className={`absolute -bottom-1 right-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${scrolled || !isHome ? 'bg-[#b0764d]' : 'bg-white'}`}></span>
            </Link>
            <Link to="/limousine" className={`relative group transition-colors px-2 py-1 ${scrolled || !isHome ? 'hover:text-[#b0764d]' : 'hover:text-white/80'}`}>
              {t('limousine')}
              <span className={`absolute -bottom-1 right-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${scrolled || !isHome ? 'bg-[#b0764d]' : 'bg-white'}`}></span>
            </Link>
            <Link to="/tours" className={`relative group transition-colors px-2 py-1 ${scrolled || !isHome ? 'hover:text-[#b0764d]' : 'hover:text-white/80'}`}>
              {t('tours')}
              <span className={`absolute -bottom-1 right-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full ${scrolled || !isHome ? 'bg-[#b0764d]' : 'bg-white'}`}></span>
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-all duration-300 ${scrolled || !isHome ? 'text-slate-700 hover:bg-slate-100' : 'text-white hover:bg-white/20'}`}
            >
              <Globe size={18} />
              {i18n.language === 'ar' ? 'English' : 'عربي'}
            </button>
            <a href="#services" className={`px-8 py-3 rounded-full font-medium transition-all duration-300 transform hover:-translate-y-0.5 ${scrolled || !isHome
              ? 'bg-gradient-to-r from-[#b0764d] to-[#8e5c38] text-white shadow-lg hover:shadow-[#b0764d]/30'
              : 'bg-white text-[#b0764d] shadow-lg hover:shadow-white/20'
              }`}>
              {t('discover_more')}
            </a>
          </div>

          <button
            className={`md:hidden p-2 rounded-lg transition-colors ${scrolled || !isHome || isMobileMenuOpen ? 'text-slate-900 hover:bg-slate-100' : 'text-white hover:bg-white/10'}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 w-full h-[100dvh] bg-white z-40 pt-28 pb-10 px-8 flex flex-col justify-between overflow-hidden">
            {/* Background Image Overlay */}
            <div className="absolute inset-0 z-0 opacity-5 pointer-events-none">
              <img src="/5.png" alt="overlay" className="w-full h-full object-cover mix-blend-multiply" />
            </div>

            <div className="flex flex-col gap-6 relative z-10 mt-4">
              <button onClick={() => { toggleLanguage(); setIsMobileMenuOpen(false); }} className="flex items-center justify-center gap-2 text-slate-500 font-medium py-3 hover:text-[#b0764d] transition-colors border-b border-slate-100 pb-6 mb-4 text-base">
                <Globe size={20} />
                {i18n.language === 'ar' ? 'English Language' : 'اللغة العربية'}
              </button>

              <Link to="/car-rental" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-900 text-center text-3xl font-display py-2 hover:text-[#b0764d] transition-colors">{t('car_rental')}</Link>
              <Link to="/limousine" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-900 text-center text-3xl font-display py-2 hover:text-[#b0764d] transition-colors">{t('limousine')}</Link>
              <Link to="/tours" onClick={() => setIsMobileMenuOpen(false)} className="text-slate-900 text-center text-3xl font-display py-2 hover:text-[#b0764d] transition-colors">{t('tours')}</Link>

              <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="bg-gradient-to-r from-[#b0764d] to-[#8e5c38] text-white text-center py-4 text-lg rounded-2xl font-medium mt-8 shadow-md shadow-[#b0764d]/20 w-full max-w-sm mx-auto flex items-center justify-center">
                {t('discover_more')}
              </a>
            </div>

            {/* Social Media Footer inside Menu */}
            <div className="relative z-10 flex flex-col items-center gap-6 mt-auto pb-4">
              <div className="w-12 h-[1px] bg-slate-200 mb-2"></div>
              <div className="flex items-center gap-8 text-slate-400">
                <a href="#" className="hover:text-[#b0764d] hover:scale-110 transition-all"><Instagram size={28} /></a>
                <a href="#" className="hover:text-[#b0764d] hover:scale-110 transition-all"><Facebook size={28} /></a>
                <a href="#" className="hover:text-[#b0764d] hover:scale-110 transition-all"><Twitter size={28} /></a>
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-[#0B172A] text-white pt-20 pb-10 px-8 mt-auto">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="font-display font-medium text-2xl tracking-widest uppercase mb-6">
                {t('site_name')}
              </div>
              <p className="text-slate-400 font-light leading-relaxed max-w-xs">
                {t('footer_tagline')}
              </p>
            </div>

            <div>
              <h4 className="font-medium text-lg mb-6">{t('services')}</h4>
              <ul className="space-y-4 text-slate-400 font-light">
                <li><Link to="/car-rental" className="hover:text-white transition-colors">{t('car_rental')}</Link></li>
                <li><Link to="/limousine" className="hover:text-white transition-colors">{t('limousine')}</Link></li>
                <li><Link to="/tours" className="hover:text-white transition-colors">{t('tours')}</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-lg mb-6">{t('for_tourists')}</h4>
              <ul className="space-y-4 text-slate-400 font-light">
                <li><a href="#" className="hover:text-white transition-colors">{t('travel_guides')}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t('visa_info')}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t('faq')}</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-lg mb-6">{t('contact_us')}</h4>
              <ul className="space-y-4 text-slate-400 font-light">
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-blue-400" />
                  <span dir="ltr">+1 (555) 123-4567</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-blue-400" />
                  <span>hello@lumina.travel</span>
                </li>
                <li className="flex items-center gap-3">
                  <MapPin size={18} className="text-blue-400" />
                  <span>{t('footer_address')}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-slate-500 text-sm font-light">
              {t('copyright')}
            </p>
            <div className="flex items-center gap-6 text-slate-400">
              <a href="#" className="hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-white transition-colors"><Twitter size={20} /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
