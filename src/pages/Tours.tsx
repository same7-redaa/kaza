import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Check, Calendar, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Tours() {
  const { t } = useTranslation();

  const tours = [
    { id: '1', name: t('tour_1'), duration: t('tour_1_dur'), price: 2000, img: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&q=80&w=600' },
    { id: '2', name: t('tour_2'), duration: t('tour_2_dur'), price: 6000, img: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&q=80&w=600' },
    { id: '3', name: t('tour_3'), duration: t('tour_3_dur'), price: 10000, img: 'https://images.unsplash.com/photo-1558588942-930faae5a389?auto=format&fit=crop&q=80&w=600' },
  ];

  const [step, setStep] = useState(1);
  const [selectedTour, setSelectedTour] = useState<string | null>(null);
  const [date, setDate] = useState('');
  const [persons, setPersons] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const nextStep = () => setStep(s => Math.min(s + 1, 3));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const tourData = tours.find(t => t.id === selectedTour);
  const tourPrice = tourData ? tourData.price : 0;
  const totalPrice = tourPrice * persons;

  return (
    <div className="pt-32 pb-24 px-8 max-w-5xl mx-auto min-h-screen">
      <div className="mb-12 text-center">
        <h1 className="font-display text-4xl text-slate-900 mb-4">{t('tours')}</h1>
        <p className="text-slate-500 font-light">{t('tour_subtitle')}</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center justify-center mb-12 dir-ltr flex-row-reverse">
        {[1, 2, 3].map((s, i) => (
          <React.Fragment key={s}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-colors ${step >= s ? 'bg-amber-500 text-white shadow-lg shadow-amber-200' : 'bg-slate-200 text-slate-500'}`}>
              {step > s ? <Check size={20} /> : s}
            </div>
            {i < 2 && <div className={`w-16 h-1 transition-colors ${step > s ? 'bg-amber-500' : 'bg-slate-200'}`} />}
          </React.Fragment>
        ))}
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="text-2xl font-display mb-6">{t('available_tours')}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {tours.map(tour => (
                <div
                  key={tour.id}
                  onClick={() => setSelectedTour(tour.id)}
                  className={`rounded-2xl overflow-hidden cursor-pointer border-2 transition-all ${selectedTour === tour.id ? 'border-amber-500 shadow-md' : 'border-transparent bg-slate-50 hover:bg-slate-100'}`}
                >
                  <img src={tour.img} alt={tour.name} className="w-full h-48 object-cover" />
                  <div className="p-5">
                    <h3 className="font-medium text-lg mb-2">{tour.name}</h3>
                    <p className="text-slate-500 text-sm mb-4">{t('duration')} {tour.duration}</p>
                    <p className="text-amber-600 font-medium">{tour.price} {t('egp')} <span className="text-slate-400 text-sm font-light">{t('per_person')}</span></p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex justify-end">
              <button disabled={!selectedTour} onClick={nextStep} className="bg-amber-500 disabled:bg-slate-300 text-white px-8 py-3 rounded-full flex items-center gap-2 hover:bg-amber-600 transition-colors">
                {t('next')} <ArrowLeft size={18} className="rtl:rotate-0 ltr:rotate-180" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="text-2xl font-display mb-6">{t('tour_details')}</h2>
            <div className="space-y-6 max-w-xl">
              <div className="bg-amber-50 rounded-2xl p-6 mb-8 w-full border border-amber-200">
                <h3 className="font-medium text-amber-900 mb-2">{tourData?.name}</h3>
                <p className="text-amber-700 text-sm mb-4">{t('tour_desc_summary')}</p>

                <div className="space-y-2 text-amber-800 text-sm bg-white/50 p-4 rounded-xl border border-amber-100">
                  <div className="flex justify-between">
                    <span>{tourPrice} {t('egp')} x {persons} {t('persons_count')}</span>
                    <span>{totalPrice} {t('egp')}</span>
                  </div>
                  <div className="flex justify-between border-t border-amber-200 pt-2 font-bold text-lg mt-2">
                    <span>{t('total_price')}</span>
                    <span>{totalPrice} {t('egp')}</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">{t('tour_date')}</label>
                <div className="relative">
                  <Calendar className="absolute rtl:left-3 ltr:right-3 top-3.5 text-slate-400" size={20} />
                  <input value={date} onChange={e => setDate(e.target.value)} type="date" className="w-full p-3 rtl:pl-10 ltr:pr-10 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">{t('persons_count')}</label>
                <div className="relative">
                  <Users className="absolute rtl:left-3 ltr:right-3 top-3.5 text-slate-400" size={20} />
                  <input value={persons} onChange={e => setPersons(Number(e.target.value))} type="number" min="1" className="w-full p-3 rtl:pl-10 ltr:pr-10 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 outline-none" />
                </div>
              </div>

              {/* Client Details Form */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200 mt-6">
                <h3 className="font-medium text-slate-900 mb-4 text-lg">{t('client_details')}</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('full_name')} *</label>
                    <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 outline-none" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('phone_number')} *</label>
                    <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 outline-none" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('email_address')}</label>
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500 outline-none" />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-between">
              <button onClick={prevStep} className="text-slate-500 px-8 py-3 rounded-full hover:bg-slate-100 transition-colors">{t('prev')}</button>
              <button disabled={!date || persons < 1 || !name || !phone} onClick={nextStep} className="bg-amber-500 disabled:bg-slate-300 text-white px-8 py-3 rounded-full flex items-center gap-2 hover:bg-amber-600 transition-colors">
                {t('confirm')} <ArrowLeft size={18} className="rtl:rotate-0 ltr:rotate-180" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check size={40} />
            </div>
            <h2 className="text-3xl font-display mb-4">{t('order_success')}</h2>
            <p className="text-slate-500 font-light max-w-md mx-auto mb-8">
              {t('tour_success_desc')} #TR-9921.
            </p>
            <button onClick={() => window.location.href = '/'} className="bg-slate-900 text-white px-8 py-3 rounded-full hover:bg-slate-800 transition-colors">
              {t('back_home')}
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
