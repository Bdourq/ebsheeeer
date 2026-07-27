import React, { useState } from 'react';
import { PlusCircle, X, MapPin, Calculator, Sparkles } from 'lucide-react';
import { Customer } from '../types';
import { calculatePoints } from '../utils/loyalty';

interface AddTripModalProps {
  customer: Customer | null;
  onClose: () => void;
  onSaveTrip: (
    customerId: string,
    amount: number,
    from: string,
    to: string
  ) => void;
}

export const AddTripModal: React.FC<AddTripModalProps> = ({
  customer,
  onClose,
  onSaveTrip
}) => {
  const [amountStr, setAmountStr] = useState<string>('20');
  const [from, setFrom] = useState<string>('اربد');
  const [to, setTo] = useState<string>('عمان');
  const [error, setError] = useState<string | null>(null);

  if (!customer) return null;

  const amountNum = parseFloat(amountStr) || 0;
  const calculatedPoints = calculatePoints(amountNum);

  const QUICK_ROUTES = [
    { from: 'اربد', to: 'عمان' },
    { from: 'عمان', to: 'اربد' },
    { from: 'اربد', to: 'الرمثا' },
    { from: 'اربد', to: 'المفرق' },
    { from: 'داخلي اربد', to: 'مجمع عمان' }
  ];

  const QUICK_AMOUNTS = [5, 10, 15, 20, 25, 30, 40, 50];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (amountNum <= 0) {
      setError('يرجى إدخال مبلغ صحيح بالدينار');
      return;
    }

    onSaveTrip(customer.id, amountNum, from.trim() || 'اربد', to.trim() || 'عمان');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-100 overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-slate-900 text-white p-4 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#FF4B3E] text-white flex items-center justify-center font-bold">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">إضافة توصيلة جديدة</h3>
              <p className="text-xs text-slate-400">
                العميل: <strong className="text-white">{customer.name}</strong> ({customer.phone})
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-full p-1.5 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          {/* Amount Input */}
          <div>
            <label className="block text-xs font-black text-slate-700 mb-1.5 flex items-center justify-between">
              <span>المبلغ بالدينار (JOD) *</span>
              <span className="text-slate-400 font-normal">كل 5 دنانير = نقطة</span>
            </label>

            <div className="relative">
              <input
                type="number"
                step="1"
                min="1"
                placeholder="20"
                value={amountStr}
                onChange={(e) => {
                  setAmountStr(e.target.value);
                  if (error) setError(null);
                }}
                autoFocus
                className="w-full bg-slate-50 border-2 border-slate-300 rounded-xl px-4 py-3 text-2xl font-black text-slate-900 focus:bg-white focus:border-[#FF4B3E] focus:ring-2 focus:ring-[#FF4B3E]/20 transition-all outline-none"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-sm">
                دينار أردني
              </span>
            </div>

            {/* Quick Amount Chips */}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {QUICK_AMOUNTS.map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => setAmountStr(amt.toString())}
                  className={`text-xs font-bold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                    amountNum === amt
                      ? 'bg-[#FF4B3E] text-white border-[#FF4B3E]'
                      : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                  }`}
                >
                  {amt} د.أ
                </button>
              ))}
            </div>
          </div>

          {/* From - To Inputs (Optional) */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2.5">
            <div className="text-xs font-extrabold text-slate-700 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#FF4B3E]" />
              <span>من - الى (اختياري)</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <span className="text-[11px] font-bold text-slate-500 block mb-1">من:</span>
                <input
                  type="text"
                  placeholder="اربد"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-800 outline-none focus:border-[#FF4B3E]"
                />
              </div>

              <div>
                <span className="text-[11px] font-bold text-slate-500 block mb-1">الى:</span>
                <input
                  type="text"
                  placeholder="عمان"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 text-xs font-bold text-slate-800 outline-none focus:border-[#FF4B3E]"
                />
              </div>
            </div>

            {/* Quick Location presets */}
            <div className="flex flex-wrap gap-1 pt-1">
              {QUICK_ROUTES.map((route, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setFrom(route.from);
                    setTo(route.to);
                  }}
                  className="text-[11px] font-semibold text-slate-600 bg-white hover:bg-slate-100 border border-slate-200 rounded-md px-2 py-0.5 cursor-pointer"
                >
                  {route.from} ⬅️ {route.to}
                </button>
              ))}
            </div>
          </div>

          {/* Big Live Calculation Banner */}
          <div className="bg-[#FF4B3E]/10 border-2 border-[#FF4B3E]/30 rounded-xl p-4 text-center">
            <div className="text-xs font-bold text-slate-600 flex items-center justify-center gap-1 mb-1">
              <Calculator className="w-3.5 h-3.5 text-[#FF4B3E]" />
              <span>حساب النقاط المكتسبة لهذه الرحلة:</span>
            </div>
            <div className="text-3xl font-black text-[#FF4B3E] tracking-tight">
              +{calculatedPoints} نقاط 🔥
            </div>
            <p className="text-[11px] text-slate-500 mt-1">
              رصيد العميل الحالي ({customer.points} نقطة) سينتقل إلى ({customer.points + calculatedPoints} نقطة)
            </p>
          </div>

          {error && (
            <p className="text-xs font-bold text-rose-600 bg-rose-50 p-2.5 rounded-lg border border-rose-200">
              {error}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#FF4B3E] hover:bg-[#e03d31] text-white font-extrabold text-base py-3.5 px-4 rounded-xl shadow-lg shadow-[#FF4B3E]/25 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            <span>حفظ الرحلة وإصدار الوصل</span>
          </button>
        </form>
      </div>
    </div>
  );
};
