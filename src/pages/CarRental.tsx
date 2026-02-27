import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Check, Car } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function CarRental() {
  const { t } = useTranslation();

  const cars = [
    { id: '1', name: t('car_1'), type: t('car_1_type'), price: '3000', img: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=400' },
    { id: '2', name: t('car_2'), type: t('car_2_type'), price: '4500', img: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=400' },
    { id: '3', name: t('car_3'), type: t('car_3_type'), price: '3200', img: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=400' },
  ];

  const [step, setStep] = useState(1);
  const [selectedCar, setSelectedCar] = useState<string | null>(null);
  const [withDriver, setWithDriver] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
  const days = isNaN(diffDays) ? 1 : diffDays;

  const carPrice = Number(cars.find(c => c.id === selectedCar)?.price) || 0;
  const driverPrice = withDriver ? 500 : 0;
  const totalPrice = (carPrice + driverPrice) * days;

  return (
    <div className="pt-32 pb-24 px-8 max-w-5xl mx-auto min-h-screen">
      <div className="mb-12 text-center">
        <h1 className="font-display text-4xl text-slate-900 mb-4">{t('car_rental')}</h1>
        <p className="text-slate-500 font-light">{t('car_subtitle')}</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center justify-center mb-12 dir-ltr flex-row-reverse">
        {[1, 2, 3, 4].map((s, i) => (
          <React.Fragment key={s}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-colors ${step >= s ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' : 'bg-slate-200 text-slate-500'}`}>
              {step > s ? <Check size={20} /> : s}
            </div>
            {i < 3 && <div className={`w-16 h-1 transition-colors ${step > s ? 'bg-blue-600' : 'bg-slate-200'}`} />}
          </React.Fragment>
        ))}
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="text-2xl font-display mb-6">{t('choose_car')}</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {cars.map(car => (
                <div
                  key={car.id}
                  onClick={() => setSelectedCar(car.id)}
                  className={`rounded-2xl overflow-hidden cursor-pointer border-2 transition-all ${selectedCar === car.id ? 'border-blue-500 shadow-md' : 'border-transparent bg-slate-50 hover:bg-slate-100'}`}
                >
                  <img src={car.img} alt={car.name} className="w-full h-40 object-cover" />
                  <div className="p-4">
                    <h3 className="font-medium text-lg mb-1">{car.name}</h3>
                    <p className="text-slate-500 text-sm mb-3">{car.type}</p>
                    <p className="text-blue-600 font-medium">{car.price} {t('egp')} <span className="text-slate-400 text-sm font-light">{t('per_day')}</span></p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex justify-end">
              <button disabled={!selectedCar} onClick={nextStep} className="bg-blue-600 disabled:bg-slate-300 text-white px-8 py-3 rounded-full flex items-center gap-2 hover:bg-blue-700 transition-colors">
                {t('next')} <ArrowLeft size={18} className="rtl:rotate-0 ltr:rotate-180" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="text-2xl font-display mb-6">{t('rental_details')}</h2>
            <div className="space-y-6 max-w-2xl">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">{t('pickup_date')}</label>
                  <input type="datetime-local" value={startDate} onChange={e => setStartDate(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">{t('dropoff_date')}</label>
                  <input type="datetime-local" value={endDate} onChange={e => setEndDate(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between cursor-pointer" onClick={() => setWithDriver(!withDriver)}>
                <div>
                  <h4 className="font-medium text-slate-900">{t('add_driver')}</h4>
                  <p className="text-sm text-slate-500">{t('add_driver_desc')}</p>
                  <p className="text-xs text-blue-600 mt-1 font-medium">{t('driver_fee')}</p>
                </div>
                <div className={`w-6 h-6 rounded border flex items-center justify-center ${withDriver ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300'}`}>
                  {withDriver && <Check size={16} />}
                </div>
              </div>

              {startDate && endDate && (
                <div className="p-4 bg-blue-50/50 rounded-xl border border-blue-100 flex justify-between items-center text-blue-900 mt-4">
                  <span className="font-medium">{t('total_price')} ({days} {t('days')}):</span>
                  <span className="font-bold text-lg">{totalPrice} {t('egp')}</span>
                </div>
              )}
            </div>
            <div className="mt-8 flex justify-between">
              <button onClick={prevStep} className="text-slate-500 px-8 py-3 rounded-full hover:bg-slate-100 transition-colors">{t('prev')}</button>
              <button disabled={!startDate || !endDate} onClick={nextStep} className="bg-blue-600 disabled:bg-slate-300 text-white px-8 py-3 rounded-full flex items-center gap-2 hover:bg-blue-700 transition-colors">
                {t('next')} <ArrowLeft size={18} className="rtl:rotate-0 ltr:rotate-180" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="text-2xl font-display mb-6">{t('terms')}</h2>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Client Details Form */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <h3 className="font-medium text-slate-900 mb-4 text-lg">{t('client_details')}</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('full_name')} *</label>
                    <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('phone_number')} *</label>
                    <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('email_address')}</label>
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none" />
                  </div>
                </div>
              </div>

              {/* Price Summary */}
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 h-fit">
                <h3 className="font-medium text-blue-900 mb-4">{t('price_summary')}</h3>
                <div className="space-y-2 text-blue-800 text-sm">
                  <div className="flex justify-between">
                    <span>{days} {t('days')} x {carPrice} {t('egp')}</span>
                    <span>{carPrice * days} {t('egp')}</span>
                  </div>
                  {withDriver && (
                    <div className="flex justify-between">
                      <span>{days} {t('days')} x 500 {t('egp')} ({t('add_driver')})</span>
                      <span>{500 * days} {t('egp')}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-blue-200 pt-2 font-bold text-lg mt-2">
                    <span>{t('total_price')}</span>
                    <span>{totalPrice} {t('egp')}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-6">
              <h3 className="font-medium text-amber-900 mb-4 text-lg">{t('terms_desc')}</h3>
              <ul className="space-y-3 text-amber-800 font-light list-disc list-inside">
                <li>{t('term_1')}</li>
                <li>{t('term_2')}</li>
                <li>{t('term_3')}</li>
              </ul>
            </div>

            <label className="flex items-center gap-3 cursor-pointer p-2 w-fit">
              <div className={`w-6 h-6 rounded border flex items-center justify-center shrink-0 ${agreed ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-300'}`}>
                <input type="checkbox" className="hidden" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
                {agreed && <Check size={16} />}
              </div>
              <span className="text-slate-700">{t('agree_terms')}</span>
            </label>

            <div className="mt-8 flex justify-between">
              <button onClick={prevStep} className="text-slate-500 px-8 py-3 rounded-full hover:bg-slate-100 transition-colors">{t('prev')}</button>
              <button disabled={!agreed || !name || !phone} onClick={nextStep} className="bg-blue-600 disabled:bg-slate-300 text-white px-8 py-3 rounded-full flex items-center gap-2 hover:bg-blue-700 transition-colors">
                {t('confirm')} <ArrowLeft size={18} className="rtl:rotate-0 ltr:rotate-180" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check size={40} />
            </div>
            <h2 className="text-3xl font-display mb-4">{t('order_success')}</h2>
            <p className="text-slate-500 font-light max-w-md mx-auto mb-8">
              {t('order_desc')} #CR-8492.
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
