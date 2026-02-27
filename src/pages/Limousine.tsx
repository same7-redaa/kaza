import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Check, Plane, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Limousine() {
  const { t } = useTranslation();

  const airports = [
    t('airport_1'),
    t('airport_2'),
    t('airport_3'),
    t('airport_4'),
    t('airport_5'),
    t('airport_6')
  ];

  const cars = [
    { id: 'sedan', name: t('limo_car_1'), desc: t('limo_car_1_desc'), price: 1500, img: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=400' },
    { id: 'suv', name: t('limo_car_2'), desc: t('limo_car_2_desc'), price: 2500, img: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&q=80&w=400' },
    { id: 'h1', name: t('limo_car_3'), desc: t('limo_car_3_desc'), price: 2000, img: 'https://images.unsplash.com/photo-1526726538690-5cbf956ae2fd?auto=format&fit=crop&q=80&w=400' },
    { id: 'hiace', name: t('limo_car_4'), desc: t('limo_car_4_desc'), price: 3000, img: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400' },
  ];

  const [step, setStep] = useState(1);
  const [selectedCar, setSelectedCar] = useState<string | null>(null);
  const [meetAndAssist, setMeetAndAssist] = useState(false);
  const [airport, setAirport] = useState('');
  const [address, setAddress] = useState('');
  const [date, setDate] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [step]);

  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));

  const carData = cars.find(c => c.id === selectedCar);
  const carPrice = carData ? carData.price : 0;
  const assistPrice = meetAndAssist ? 1000 : 0;
  const totalPrice = carPrice + assistPrice;

  return (
    <div className="pt-32 pb-24 px-8 max-w-5xl mx-auto min-h-screen">
      <div className="mb-12 text-center">
        <h1 className="font-display text-4xl text-slate-900 mb-4">{t('limousine')}</h1>
        <p className="text-slate-500 font-light">{t('limo_subtitle')}</p>
      </div>

      {/* Stepper */}
      <div className="flex items-center justify-center mb-12 dir-ltr flex-row-reverse">
        {[1, 2, 3, 4].map((s, i) => (
          <React.Fragment key={s}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium transition-colors ${step >= s ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' : 'bg-slate-200 text-slate-500'}`}>
              {step > s ? <Check size={20} /> : s}
            </div>
            {i < 3 && <div className={`w-16 h-1 transition-colors ${step > s ? 'bg-emerald-600' : 'bg-slate-200'}`} />}
          </React.Fragment>
        ))}
      </div>

      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="text-2xl font-display mb-6">{t('trip_details')}</h2>
            <div className="space-y-6 max-w-2xl">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">{t('airport')}</label>
                <div className="relative">
                  <Plane className="absolute rtl:left-3 ltr:right-3 top-3.5 text-slate-400" size={20} />
                  <select value={airport} onChange={e => setAirport(e.target.value)} className="w-full p-3 rtl:pl-10 ltr:pr-10 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none appearance-none bg-white">
                    <option value="">{t('choose_airport')}</option>
                    {airports.map(a => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">{t('dropoff_address')}</label>
                <div className="relative">
                  <MapPin className="absolute rtl:left-3 ltr:right-3 top-3.5 text-slate-400" size={20} />
                  <input type="text" value={address} onChange={e => setAddress(e.target.value)} placeholder={t('address_placeholder')} className="w-full p-3 rtl:pl-10 ltr:pr-10 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">{t('arrival_date')}</label>
                <input type="datetime-local" value={date} onChange={e => setDate(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none" />
              </div>
            </div>
            <div className="mt-8 flex justify-end">
              <button disabled={!airport || !address || !date} onClick={nextStep} className="bg-emerald-600 disabled:bg-slate-300 text-white px-8 py-3 rounded-full flex items-center gap-2 hover:bg-emerald-700 transition-colors">
                {t('next')} <ArrowLeft size={18} className="rtl:rotate-0 ltr:rotate-180" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="text-2xl font-display mb-6">{t('choose_car_services')}</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {cars.map(car => (
                <div
                  key={car.id}
                  onClick={() => setSelectedCar(car.id)}
                  className={`flex gap-4 p-4 rounded-2xl cursor-pointer border-2 transition-all ${selectedCar === car.id ? 'border-emerald-500 bg-emerald-50/50 shadow-md' : 'border-slate-100 bg-white hover:border-slate-200'}`}
                >
                  <img src={car.img} alt={car.name} className="w-24 h-24 rounded-xl object-cover shrink-0" />
                  <div className="flex flex-col justify-center">
                    <h3 className="font-medium text-lg mb-1">{car.name}</h3>
                    <p className="text-slate-500 text-sm mb-2">{car.desc}</p>
                    <p className="text-emerald-600 font-medium">{car.price} {t('egp')}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-200 flex items-start gap-4 cursor-pointer" onClick={() => setMeetAndAssist(!meetAndAssist)}>
              <div className={`mt-1 w-6 h-6 rounded border flex items-center justify-center shrink-0 ${meetAndAssist ? 'bg-emerald-600 border-emerald-600 text-white' : 'border-slate-300 bg-white'}`}>
                {meetAndAssist && <Check size={16} />}
              </div>
              <div>
                <h4 className="font-medium text-slate-900 mb-1">{t('meet_assist')} (+1000 {t('egp')})</h4>
                <p className="text-sm text-slate-500 font-light leading-relaxed">
                  {t('meet_assist_desc')}
                </p>
              </div>
            </div>

            <div className="mt-8 flex justify-between">
              <button onClick={prevStep} className="text-slate-500 px-8 py-3 rounded-full hover:bg-slate-100 transition-colors">{t('prev')}</button>
              <button disabled={!selectedCar} onClick={nextStep} className="bg-emerald-600 disabled:bg-slate-300 text-white px-8 py-3 rounded-full flex items-center gap-2 hover:bg-emerald-700 transition-colors">
                {t('next')} <ArrowLeft size={18} className="rtl:rotate-0 ltr:rotate-180" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="text-2xl font-display mb-6">{t('review_booking')}</h2>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Client Details Form */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200">
                <h3 className="font-medium text-slate-900 mb-4 text-lg">{t('client_details')}</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('full_name')} *</label>
                    <input type="text" value={name} onChange={e => setName(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('phone_number')} *</label>
                    <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">{t('email_address')}</label>
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none" />
                  </div>
                </div>
              </div>

              {/* Booking Summary */}
              <div className="bg-slate-50 rounded-2xl p-6 h-fit text-slate-800 border border-slate-200">
                <div className="flex justify-between border-b border-slate-200 pb-4">
                  <span className="text-slate-500">{t('route')}</span>
                  <span className="font-medium">{t('route_desc')}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-4">
                  <span className="text-slate-500">{t('car_label')}</span>
                  <span className="font-medium">{carData?.name}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 pb-4">
                  <span className="text-slate-500">{t('meet_assist')}</span>
                  <span className="font-medium">{meetAndAssist ? t('yes') : t('no')}</span>
                </div>

                <div className="flex justify-between pt-2">
                  <span className="text-slate-500">{t('subtotal')} ({t('car_label')})</span>
                  <span className="font-medium">{carPrice} {t('egp')}</span>
                </div>
                {meetAndAssist && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">{t('meet_fee')}</span>
                    <span className="font-medium">{assistPrice} {t('egp')}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-slate-200 pt-4 font-bold text-xl text-emerald-700">
                  <span>{t('total_price')}</span>
                  <span>{totalPrice} {t('egp')}</span>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-between">
              <button onClick={prevStep} className="text-slate-500 px-8 py-3 rounded-full hover:bg-slate-100 transition-colors">{t('prev')}</button>
              <button disabled={!name || !phone} onClick={nextStep} className="bg-emerald-600 disabled:bg-slate-300 text-white px-8 py-3 rounded-full flex items-center gap-2 hover:bg-emerald-700 transition-colors">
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
              {t('limo_success_desc')} #LM-3012.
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
