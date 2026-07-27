import React, { useState } from 'react';
import { Award, Gift, Phone, Car, Sparkles, X, Check, Copy, ExternalLink } from 'lucide-react';
import { Customer } from '../types';
import { formatWhatsAppPhone } from '../utils/loyalty';

interface CustomerPortalModalProps {
  customer: Customer | null;
  onClose: () => void;
}

export const CustomerPortalModal: React.FC<CustomerPortalModalProps> = ({ customer, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!customer) return null;

  const link = `ebshir.com/p/${customer.phone}`;
  const totalPoints = customer.points;

  // Reward Progress calculations
  const progress15 = Math.min(100, Math.round((totalPoints / 15) * 100));
  const progress25 = Math.min(100, Math.round((totalPoints / 25) * 100));

  let nextRewardName = 'رحلة راكب مجانية';
  let pointsToNextReward = 15 - totalPoints;

  if (totalPoints >= 15 && totalPoints < 25) {
    nextRewardName = 'سيارة كاملة مجانية (اربد - عمان)';
    pointsToNextReward = 25 - totalPoints;
  } else if (totalPoints >= 25) {
    nextRewardName = 'سيارة كاملة مجانية 🎉';
    pointsToNextReward = 0;
  }

  const handleCopyLink = () => {
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-slate-900 text-white rounded-3xl max-w-lg w-full shadow-2xl border border-slate-800 overflow-hidden relative flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar with simulated URL */}
        <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-mono text-slate-300 font-semibold dir-ltr">{link}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyLink}
              className="hover:text-white flex items-center gap-1 text-[11px] bg-slate-800 px-2 py-0.5 rounded cursor-pointer"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'تم النسخ' : 'نسخ الرابط'}</span>
            </button>
            <button onClick={onClose} className="hover:text-white bg-slate-800 p-1 rounded-full cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Content Body simulating customer mobile page */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Header Card */}
          <div className="text-center relative bg-gradient-to-b from-[#FF4B3E]/20 to-transparent p-6 rounded-2xl border border-[#FF4B3E]/30">
            <div className="w-16 h-16 rounded-full bg-[#FF4B3E] text-white mx-auto flex items-center justify-center text-3xl font-black shadow-lg shadow-[#FF4B3E]/40 mb-3">
              أبشر
            </div>
            <h2 className="text-2xl font-black text-white">{customer.name}</h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5 dir-ltr">{customer.phone}</p>

            {/* Big Points Badge */}
            <div className="mt-4 bg-[#FF4B3E] text-white p-4 rounded-2xl shadow-xl shadow-[#FF4B3E]/30 inline-block w-full">
              <div className="text-xs font-bold text-white/80">رصيد نقاطك الحالي</div>
              <div className="text-5xl font-black tracking-tight mt-1">{totalPoints}</div>
              <div className="text-xs font-bold text-amber-200 mt-1">1 نقطة لكل 5 دنانير</div>
            </div>
          </div>

          {/* Reward Goal Cards */}
          <div className="space-y-3">
            <h3 className="text-sm font-extrabold text-slate-300 flex items-center gap-2">
              <Gift className="w-4 h-4 text-[#FF4B3E]" />
              <span>هدية أبشر الترحيبية والتراكمية:</span>
            </h3>

            {/* Goal 1: 15 Points */}
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-xs font-black text-[#FF4B3E]">الجائزة الأولى (15 نقطة)</span>
                  <h4 className="font-bold text-white text-sm">رحلة راكب مجانية 🎟️</h4>
                </div>
                <span className={`text-xs font-black px-2.5 py-1 rounded-full ${totalPoints >= 15 ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40' : 'bg-slate-700 text-slate-300'}`}>
                  {totalPoints >= 15 ? 'جاهز للاستبدال! 🎉' : `${totalPoints} / 15`}
                </span>
              </div>
              <div className="w-full bg-slate-700 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-[#FF4B3E] h-full transition-all duration-500 rounded-full"
                  style={{ width: `${progress15}%` }}
                />
              </div>
            </div>

            {/* Goal 2: 25 Points */}
            <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-xs font-black text-amber-400">الجائزة الكبرى (25 نقطة)</span>
                  <h4 className="font-bold text-white text-sm">سيارة كاملة مجانية (اربد 🚗 عمان)</h4>
                </div>
                <span className={`text-xs font-black px-2.5 py-1 rounded-full ${totalPoints >= 25 ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-slate-700 text-slate-300'}`}>
                  {totalPoints >= 25 ? 'حققت الجائزة! 🏆' : `${totalPoints} / 25`}
                </span>
              </div>
              <div className="w-full bg-slate-700 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-amber-400 h-full transition-all duration-500 rounded-full"
                  style={{ width: `${progress25}%` }}
                />
              </div>
            </div>
          </div>

          {/* Trip History Summary */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-400 flex items-center justify-between">
              <span>سجل آخر الرحلات:</span>
              <span>مجموع الرحلات: {customer.totalTrips}</span>
            </h3>

            {customer.trips.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-4 bg-slate-800/40 rounded-xl">لا يوجد رحلات مسجلة بعد</p>
            ) : (
              <div className="space-y-2">
                {customer.trips.map((trip) => (
                  <div key={trip.id} className="bg-slate-800/60 p-3 rounded-xl flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-slate-200 block">{trip.from} ⬅️ {trip.to}</span>
                      <span className="text-[10px] text-slate-400">{trip.timestamp}</span>
                    </div>
                    <div className="text-left">
                      <span className="font-black text-[#FF4B3E] text-sm block">+{trip.points} نقطة</span>
                      <span className="text-[10px] text-slate-400">{trip.amount} د.أ</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer note */}
          <div className="text-center pt-2 border-t border-slate-800">
            <p className="text-[11px] text-slate-400 font-semibold">
              أبشر فزعة الشمال • للتواصل والحجز: <span className="text-amber-400 font-mono">0786665090</span>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
