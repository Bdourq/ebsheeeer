import React, { useState, useEffect } from 'react';
import { UserPlus, Phone, User, CheckCircle2, AlertCircle, Car, Sparkles, Send, Award, Zap } from 'lucide-react';
import { Customer } from '../types';
import { calculatePoints } from '../utils/loyalty';

interface RegisterCustomerFormProps {
  customers: Customer[];
  onRegister: (name: string, phone: string) => void;
  onAddTrip: (customerId: string, amount: number, from: string, to: string) => void;
  existingPhones: string[];
}

export const RegisterCustomerForm: React.FC<RegisterCustomerFormProps> = ({
  customers,
  onRegister,
  onAddTrip,
  existingPhones
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);

  // Quick Trip fields
  const [tripAmount, setTripAmount] = useState<number>(20);
  const [fromRoute, setFromRoute] = useState<string>('اربد');
  const [toRoute, setToRoute] = useState<string>('عمان');

  // Matched customer state
  const [matchedCustomer, setMatchedCustomer] = useState<Customer | null>(null);

  // Auto-lookup customer whenever phone changes
  useEffect(() => {
    const clean = phone.trim().replace(/\D/g, '');
    if (clean.length >= 7) {
      const found = customers.find((c) => {
        const cClean = c.phone.replace(/\D/g, '');
        return cClean.includes(clean) || clean.includes(cClean);
      });

      if (found) {
        setMatchedCustomer(found);
        setName(found.name);
      } else {
        setMatchedCustomer(null);
      }
    } else {
      setMatchedCustomer(null);
    }
  }, [phone, customers]);

  const handleRegisterOnly = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim().replace(/\s+/g, '');

    if (!trimmedPhone) {
      setError('الرجاء إدخال رقم الهاتف');
      return;
    }

    if (!trimmedName) {
      setError('الرجاء إدخال اسم العميل');
      return;
    }

    if (!/^07[789]\d{7}$/.test(trimmedPhone) && !/^07\d{8}$/.test(trimmedPhone)) {
      setError('يرجى كتابة رقم هاتف أردني صحيح يتكون من 10 أرقام (مثال: 0786665090)');
      return;
    }

    if (existingPhones.includes(trimmedPhone) && !matchedCustomer) {
      setError(`الرقم ${trimmedPhone} مسجل مسبقاً في النظام!`);
      return;
    }

    onRegister(trimmedName, trimmedPhone);
    setName('');
    setPhone('');
    setMatchedCustomer(null);
  };

  const handleAddQuickTrip = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const trimmedPhone = phone.trim().replace(/\s+/g, '');

    if (!trimmedPhone) {
      setError('الرجاء إدخال رقم هاتف العميل أولاً');
      return;
    }

    if (!tripAmount || tripAmount <= 0) {
      setError('الرجاء تحديد قيمة الرحلة (د.أ)');
      return;
    }

    if (matchedCustomer) {
      // Add trip to registered customer
      onAddTrip(matchedCustomer.id, tripAmount, fromRoute, toRoute);
      setPhone('');
      setName('');
      setMatchedCustomer(null);
    } else {
      // If customer not registered yet, register first
      const trimmedName = name.trim();
      if (!trimmedName) {
        setError('الرجاء إدخال اسم العميل لتسجيله وإضافة الرحلة');
        return;
      }

      onRegister(trimmedName, trimmedPhone);
      setPhone('');
      setName('');
    }
  };

  const calculatedNewPoints = calculatePoints(tripAmount);

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FF4B3E]/10 text-[#FF4B3E] flex items-center justify-center font-black">
            <Zap className="w-5 h-5 text-[#FF4B3E]" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900">
              تسجيل عميل أو إضافة رحلة سريعة (POS)
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              اكتب رقم الهاتف للتعرف التلقائي ثم حدد قيمة الرحلة بنقرة واحدة ⚡
            </p>
          </div>
        </div>

        {matchedCustomer ? (
          <span className="bg-emerald-50 text-emerald-700 text-xs font-black px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1.5 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            عميل مسجل تلقائياً
          </span>
        ) : (
          <span className="hidden sm:inline-flex bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-full border border-slate-200 items-center gap-1">
            <UserPlus className="w-3.5 h-3.5 text-slate-500" />
            عميل جديد
          </span>
        )}
      </div>

      {/* Main Form Inputs */}
      <form onSubmit={matchedCustomer ? handleAddQuickTrip : handleRegisterOnly} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          
          {/* Input 1: Phone */}
          <div>
            <label className="block text-xs font-black text-slate-700 mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#FF4B3E]" />
                رقم الهاتف (07...) <span className="text-[#FF4B3E]">*</span>
              </span>
              {matchedCustomer && (
                <span className="text-[11px] font-bold text-emerald-600">
                  تم التعرف عليه!
                </span>
              )}
            </label>
            <input
              type="tel"
              placeholder="0786665090"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (error) setError(null);
              }}
              dir="ltr"
              className={`w-full border-2 rounded-xl px-3.5 py-2.5 font-bold text-base transition-all outline-none text-right dir-ltr ${
                matchedCustomer
                  ? 'bg-emerald-50/60 border-emerald-300 text-slate-900 focus:border-emerald-500'
                  : 'bg-slate-50 border-slate-200 text-slate-900 focus:bg-white focus:border-[#FF4B3E] focus:ring-2 focus:ring-[#FF4B3E]/20'
              }`}
            />
          </div>

          {/* Input 2: Name */}
          <div>
            <label className="block text-xs font-black text-slate-700 mb-1.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#FF4B3E]" />
                اسم العميل <span className="text-[#FF4B3E]">*</span>
              </span>
              {matchedCustomer && (
                <span className="text-[11px] font-extrabold text-[#FF4B3E] bg-[#FF4B3E]/10 px-2.5 py-0.5 rounded-full border border-[#FF4B3E]/20">
                  رصيده الحالي: {matchedCustomer.points} نقطة
                </span>
              )}
            </label>
            <input
              type="text"
              placeholder="مثال: أيهم البطاينة"
              value={name}
              readOnly={!!matchedCustomer}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError(null);
              }}
              className={`w-full border-2 rounded-xl px-3.5 py-2.5 font-bold text-base transition-all outline-none ${
                matchedCustomer
                  ? 'bg-slate-100 border-slate-200 text-slate-800 cursor-not-allowed'
                  : 'bg-slate-50 border-slate-200 text-slate-900 focus:bg-white focus:border-[#FF4B3E] focus:ring-2 focus:ring-[#FF4B3E]/20'
              }`}
            />
          </div>
        </div>

        {/* Quick Trip Value Bar */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-3">
          <div className="flex items-center justify-between text-xs font-black text-slate-800">
            <span className="flex items-center gap-1.5">
              <Car className="w-4 h-4 text-[#FF4B3E]" />
              قيمة الرحلة الحالية (JOD):
            </span>
            <span className="text-[#FF4B3E] font-black bg-[#FF4B3E]/10 px-3 py-0.5 rounded-full border border-[#FF4B3E]/20">
              +{calculatedNewPoints} نقاط جديدة 🔥
            </span>
          </div>

          {/* Quick Amount Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {[5, 10, 15, 20, 25, 30, 40, 50].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setTripAmount(amt)}
                className={`px-3.5 py-1.5 rounded-xl font-extrabold text-xs transition-all cursor-pointer ${
                  tripAmount === amt
                    ? 'bg-[#FF4B3E] text-white shadow-md shadow-[#FF4B3E]/20 scale-105'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {amt} د.أ
              </button>
            ))}

            <div className="flex items-center gap-1.5 shrink-0 mr-auto">
              <span className="text-xs font-bold text-slate-500">مبلغ آخر:</span>
              <input
                type="number"
                min="1"
                value={tripAmount || ''}
                onChange={(e) => setTripAmount(Number(e.target.value))}
                className="w-20 bg-white border border-slate-300 rounded-xl px-2 py-1 font-bold text-center text-slate-900 text-xs focus:border-[#FF4B3E] outline-none"
              />
              <span className="text-xs font-bold text-slate-600">د.أ</span>
            </div>
          </div>

          {/* Route selector presets */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-slate-600 pt-1 border-t border-slate-200/60">
            <span className="text-slate-500">مسار الرحلة:</span>
            {[
              { from: 'اربد', to: 'عمان' },
              { from: 'عمان', to: 'اربد' },
              { from: 'اربد', to: 'الرمثا' },
              { from: 'اربد', to: 'المفرق' },
              { from: 'داخلي اربد', to: 'مجمع عمان' }
            ].map((route, i) => {
              const isSelected = fromRoute === route.from && toRoute === route.to;
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setFromRoute(route.from);
                    setToRoute(route.to);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {route.from} ⬅️ {route.to}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          {matchedCustomer ? (
            <button
              type="button"
              onClick={handleAddQuickTrip}
              className="flex-1 bg-[#FF4B3E] hover:bg-[#e03d31] text-white font-extrabold text-sm py-3 px-5 rounded-xl shadow-md shadow-[#FF4B3E]/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Car className="w-4 h-4" />
              <span>إضافة رحلة بـ {tripAmount} د.أ للعميل ({matchedCustomer.name}) 🔥</span>
            </button>
          ) : (
            <>
              <button
                type="submit"
                className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm py-3 px-5 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <UserPlus className="w-4 h-4 text-white" />
                <span>تسجيل العميل وإرسال رسالة الترحبب 📩</span>
              </button>

              <button
                type="button"
                onClick={handleAddQuickTrip}
                className="flex-1 bg-[#FF4B3E] hover:bg-[#e03d31] text-white font-extrabold text-sm py-3 px-5 rounded-xl shadow-md shadow-[#FF4B3E]/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Car className="w-4 h-4" />
                <span>تسجيل العميل + إضافة الرحلة مباشرة 🚗</span>
              </button>
            </>
          )}
        </div>
      </form>

      {error && (
        <div className="mt-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold rounded-xl p-3 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};


