import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Car, Plane, Map } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Home() {
  const { t } = useTranslation();

  return (
    <div className="overflow-x-hidden w-full">
      <section className="relative h-screen w-full flex flex-col justify-between">
        <div className="absolute inset-0 z-0">
          <img
            src="/old-times-egypt.jpeg"
            alt="Hero Background"
            className="w-full h-full object-cover blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-[#b0764d]"></div>
        </div>

        <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-4 mt-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="font-display font-extralight text-4xl md:text-6xl lg:text-7xl text-white tracking-[0.05em] mb-6"
          >
            {t('home_title')} <span className="font-medium">{t('home_title_highlight')}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-white/80 text-lg md:text-xl max-w-2xl font-light mb-10 leading-relaxed"
          >
            {t('home_desc')}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="flex flex-wrap justify-center gap-4"
          >
            <a href="#services" className="group flex items-center gap-3 bg-gradient-to-r from-blue-500/90 to-blue-700/90 hover:from-blue-500 hover:to-blue-700 text-white px-8 py-4 rounded-full backdrop-blur-md transition-all duration-300 shadow-[0_8px_32px_rgba(37,99,235,0.25)] relative z-10">
              <span className="font-medium tracking-wide">{t('discover_more')}</span>
              <div className="bg-white/20 rounded-full p-1.5 group-hover:-translate-x-1 transition-transform">
                <ArrowLeft size={16} className="rtl:rotate-0 ltr:rotate-180" />
              </div>
            </a>
          </motion.div>
        </div>
      </section>

      <section id="services" className="relative py-16 md:py-24 px-4 md:px-8 bg-gradient-to-b from-[#b0764d] via-[#f9f5f2] to-white">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180%] sm:w-[140%] lg:w-[110%] max-w-[1400px] flex justify-center z-40 pointer-events-none mix-blend-normal">
          <img src="/3m-protection.png" alt="3M Protection Overlay" className="w-full h-auto object-contain drop-shadow-2xl scale-125 md:scale-110 opacity-40" />
        </div>

        <div className="absolute top-1/2 right-0 md:-right-20 -translate-y-1/2 w-[400px] md:w-[600px] opacity-[0.07] pointer-events-none z-0">
          <img src="/gml.png" alt="pattern" className="w-full h-auto drop-shadow-2xl blur-[2px]" />
        </div>
        <div className="relative z-20 max-w-7xl mx-auto mt-16 md:mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            <h2 className="font-display text-3xl md:text-5xl text-slate-900 font-light tracking-wide mb-6">
              {t('site_name')} <span className="bg-[#a76f47]/10 text-[#a76f47] px-4 md:px-6 py-1 md:py-2 rounded-full text-2xl md:text-4xl font-medium">{t('home_title')}</span>
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-base md:text-lg font-light leading-relaxed">
              {t('home_subtitle')}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}>
              <Link to="/car-rental" className="group block bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 h-full relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none">
                  <img src="/5.png" alt="overlay" className="w-full h-full object-cover mix-blend-multiply" />
                </div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Car size={32} />
                  </div>
                  <h3 className="text-2xl font-display text-slate-900 mb-4">{t('car_rental')}</h3>
                  <p className="text-slate-500 font-light leading-relaxed mb-6">
                    {t('car_desc')}
                  </p>
                  <span className="text-blue-600 font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                    {t('book_now')} <ArrowLeft size={16} className="rtl:rotate-0 ltr:rotate-180" />
                  </span>
                </div>
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
              <Link to="/limousine" className="group block bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 h-full relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none">
                  <img src="/6.png" alt="overlay" className="w-full h-full object-cover mix-blend-multiply" />
                </div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Plane size={32} />
                  </div>
                  <h3 className="text-2xl font-display text-slate-900 mb-4">{t('limousine')}</h3>
                  <p className="text-slate-500 font-light leading-relaxed mb-6">
                    {t('limo_desc')}
                  </p>
                  <span className="text-emerald-600 font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                    {t('book_now')} <ArrowLeft size={16} className="rtl:rotate-0 ltr:rotate-180" />
                  </span>
                </div>
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}>
              <Link to="/tours" className="group block bg-white rounded-[2rem] p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 h-full relative overflow-hidden">
                <div className="absolute inset-0 z-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none">
                  <img src="/7.png" alt="overlay" className="w-full h-full object-cover mix-blend-multiply" />
                </div>
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Map size={32} />
                  </div>
                  <h3 className="text-2xl font-display text-slate-900 mb-4">{t('tours')}</h3>
                  <p className="text-slate-500 font-light leading-relaxed mb-6">
                    {t('tour_desc')}
                  </p>
                  <span className="text-amber-600 font-medium flex items-center gap-2 group-hover:gap-3 transition-all">
                    {t('book_now')} <ArrowLeft size={16} className="rtl:rotate-0 ltr:rotate-180" />
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="relative z-30 pb-16 md:pb-24 overflow-hidden bg-white">
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{ backgroundImage: "url('/pharaonic-pattern.svg')", backgroundSize: '120px 120px', backgroundRepeat: 'repeat' }}
        ></div>

        <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white pointer-events-none z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-white pointer-events-none z-10"></div>

        {/* The overlapping line pattern placed absolutely right across the middle of the card's background */}
        <div
          className="absolute top-24 md:top-36 left-0 right-0 w-full h-12 md:h-16 opacity-80 z-20 pointer-events-none"
          style={{
            backgroundImage: "url('/ssssssss.png')",
            backgroundSize: 'auto 100%',
            backgroundRepeat: 'repeat-x',
            backgroundPosition: 'center'
          }}
        ></div>

        <div className="relative z-30 max-w-7xl mx-auto flex flex-col gap-20 px-4 md:px-8 mt-12 md:mt-24">
          <div className="relative z-50">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative text-center p-8 md:p-14 rounded-[3rem] shadow-[0_8px_40px_rgba(0,0,0,0.15)] max-w-4xl mx-auto overflow-hidden z-50 mb-8"
            >
              <img src="/download-2.jpeg" alt="background" className="absolute inset-0 w-full h-full object-cover blur-[2px] z-0 scale-105" />

              <div className="absolute inset-0 bg-[#b0764d]/40 z-10 pointer-events-none"></div>
              <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none"></div>

              <div className="relative z-20">
                <h2 className="font-display text-3xl md:text-5xl text-white font-light tracking-wide mb-6">
                  {t('details')} <span className="bg-white/20 text-white px-4 md:px-6 py-1 md:py-2 rounded-full font-medium backdrop-blur-md">{t('full')}</span>
                </h2>
                <p className="text-white max-w-2xl mx-auto text-base md:text-lg font-light leading-relaxed drop-shadow-sm">
                  {t('details_desc')}
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col md:flex-row items-center gap-8 md:gap-12 bg-white p-6 md:p-12 rounded-[2rem] md:rounded-[2.5rem] hover:shadow-[0_20px_60px_rgba(0,0,0,0.03)] border border-transparent hover:border-slate-100 transition-all duration-500 group relative overflow-hidden"
          >
            <div className="absolute inset-0 z-0 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
              <img src="/5.png" alt="overlay" className="w-full h-full object-cover mix-blend-multiply" />
            </div>

            <div className="w-full md:w-1/2 overflow-hidden rounded-2xl md:rounded-[2rem] border-2 border-[#b0764d] relative group/image z-10">
              <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80" alt="Cars" className="w-full h-64 md:h-[400px] object-cover group-hover:scale-105 transition-transform duration-1000" />
            </div>
            <div className="w-full md:w-1/2 space-y-4 md:space-y-6 relative z-10">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-[#b0764d]/10 text-[#b0764d] rounded-2xl flex items-center justify-center">
                <Car size={32} className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-2xl md:text-3xl font-display text-slate-900 group-hover:text-[#b0764d] transition-colors duration-500">{t('car_title')}</h3>
              <p className="text-slate-600 font-light leading-relaxed text-base md:text-lg">
                {t('car_desc')}
              </p>
              <Link to="/car-rental" className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#b0764d] to-[#8e5c38] hover:from-[#8e5c38] hover:to-[#b0764d] text-white px-8 py-3.5 rounded-2xl font-medium transition-all duration-300 shadow-lg hover:shadow-[#b0764d]/30 hover:-translate-y-1 mt-6 group/btn w-fit">
                {t('book_now')} <ArrowLeft size={18} className="transform rtl:group-hover/btn:-translate-x-1 ltr:group-hover/btn:translate-x-1 transition-transform rtl:rotate-0 ltr:rotate-180" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-12 bg-white p-6 md:p-12 rounded-[2rem] md:rounded-[2.5rem] hover:shadow-[0_20px_60px_rgba(0,0,0,0.03)] border border-transparent hover:border-slate-100 transition-all duration-500 group relative overflow-hidden"
          >
            <div className="absolute inset-0 z-0 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
              <img src="/6.png" alt="overlay" className="w-full h-full object-cover mix-blend-multiply" />
            </div>

            <div className="w-full md:w-1/2 overflow-hidden rounded-2xl md:rounded-[2rem] border-2 border-[#b0764d] relative group/image z-10">
              <img src="https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80" alt="Limo" className="w-full h-64 md:h-[400px] object-cover group-hover:scale-105 transition-transform duration-1000" />
            </div>
            <div className="w-full md:w-1/2 space-y-4 md:space-y-6 md:pr-12 md:pl-12 relative z-10">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-[#b0764d]/10 text-[#b0764d] rounded-2xl flex items-center justify-center">
                <Plane size={32} className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-2xl md:text-3xl font-display text-slate-900 group-hover:text-[#b0764d] transition-colors duration-500">{t('limo_title')}</h3>
              <p className="text-slate-600 font-light leading-relaxed text-base md:text-lg">
                {t('limo_desc')}
              </p>
              <Link to="/limousine" className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#b0764d] to-[#8e5c38] hover:from-[#8e5c38] hover:to-[#b0764d] text-white px-8 py-3.5 rounded-2xl font-medium transition-all duration-300 shadow-lg hover:shadow-[#b0764d]/30 hover:-translate-y-1 mt-6 group/btn w-fit">
                {t('book_now')} <ArrowLeft size={18} className="transform rtl:group-hover/btn:-translate-x-1 ltr:group-hover/btn:translate-x-1 transition-transform rtl:rotate-0 ltr:rotate-180" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col md:flex-row items-center gap-8 md:gap-12 bg-white p-6 md:p-12 rounded-[2rem] md:rounded-[2.5rem] hover:shadow-[0_20px_60px_rgba(0,0,0,0.03)] border border-transparent hover:border-slate-100 transition-all duration-500 group relative overflow-hidden"
          >
            <div className="absolute inset-0 z-0 opacity-[0.03] group-hover:opacity-10 transition-opacity duration-500 pointer-events-none">
              <img src="/7.png" alt="overlay" className="w-full h-full object-cover mix-blend-multiply" />
            </div>

            <div className="w-full md:w-1/2 overflow-hidden rounded-2xl md:rounded-[2rem] border-2 border-[#b0764d] relative group/image z-10">
              <img src="https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&q=80" alt="Tours" className="w-full h-64 md:h-[400px] object-cover group-hover:scale-105 transition-transform duration-1000" />
            </div>
            <div className="w-full md:w-1/2 space-y-4 md:space-y-6 relative z-10">
              <div className="w-14 h-14 md:w-16 md:h-16 bg-[#b0764d]/10 text-[#b0764d] rounded-2xl flex items-center justify-center">
                <Map size={32} className="w-6 h-6 md:w-8 md:h-8" />
              </div>
              <h3 className="text-2xl md:text-3xl font-display text-slate-900 group-hover:text-[#b0764d] transition-colors duration-500">{t('tour_title')}</h3>
              <p className="text-slate-600 font-light leading-relaxed text-base md:text-lg">
                {t('tour_desc')}
              </p>
              <Link to="/tours" className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-[#b0764d] to-[#8e5c38] hover:from-[#8e5c38] hover:to-[#b0764d] text-white px-8 py-3.5 rounded-2xl font-medium transition-all duration-300 shadow-lg hover:shadow-[#b0764d]/30 hover:-translate-y-1 mt-6 group/btn w-fit">
                {t('book_now')} <ArrowLeft size={18} className="transform rtl:group-hover/btn:-translate-x-1 ltr:group-hover/btn:translate-x-1 transition-transform rtl:rotate-0 ltr:rotate-180" />
              </Link>
            </div>
          </motion.div>

        </div>
      </section>
    </div>
  );
}
