import React, { useState } from 'react';
import { Phone, Search, Gift, Send, AlertCircle, ArrowRight, Car, Sparkles, CheckCircle2, Users } from 'lucide-react';
import { Customer } from '../types';

interface CustomerLoginPortalProps {
  customers: Customer[];
  onBackToAdmin: () => void;
}

export const CustomerLoginPortal: React.FC<CustomerLoginPortalProps> = ({ customers, onBackToAdmin }) => {
  const [phone, setPhone] = useState('');
  const [searchedCustomer, setSearchedCustomer] = useState<Customer | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    const cleanPhone = phone.trim().replace(/\s+/g, '');

    if (!cleanPhone) {
      setErrorMessage('الرجاء إدخال رقم الهاتف أولاً');
      setSearchedCustomer(null);
      setHasSearched(false);
      return;
    }

    // Lookup customer by matching digits
    const found = customers.find((c) => {
      const cClean = c.phone.replace(/\D/g, '');
      const queryClean = cleanPhone.replace(/\D/g, '');
      return cClean.includes(queryClean) || queryClean.includes(cClean);
    });

    setHasSearched(true);

    if (found) {
      setSearchedCustomer(found);
      setErrorMessage(null);
    } else {
      setSearchedCustomer(null);
      setErrorMessage('دخل رقمك المسجل عنا');
    }
  };

  const adminWhatsAppPhone = '962786665090';
  const adminWhatsAppUrl = `https://wa.me/${adminWhatsAppPhone}?text=${encodeURIComponent(
    searchedCustomer
      ? `مرحبا ابشر - فزعة الشمال، أنا العميل ${searchedCustomer.name} (${searchedCustomer.phone}) وحاب أستفسر عن نقاطي`
      : `مرحبا ابشر - فزعة الشمال، حاب أسجل رقمي بنظام النقاط (${phone || '07...'})`
  )}`;

  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Search Header Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm relative overflow-hidden space-y-5">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#FF4B3E] text-white flex items-center justify-center font-black text-2xl shadow-md shadow-[#FF4B3E]/20">
              أبشر
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900">استعلام نقاط العميل</h2>
              <p className="text-xs text-slate-500 font-semibold">
                دخول مباشر برقم الهاتف - بدون كلمة سر أو OTP ⚡
              </p>
            </div>
          </div>

          <button
            onClick={onBackToAdmin}
            className="text-xs font-black text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
          >
            <ArrowRight className="w-3.5 h-3.5" />
            <span>لوحة الإدارة</span>
          </button>
        </div>

        {/* Phone Lookup Form */}
        <form onSubmit={handleSearch} className="space-y-3">
          <div>
            <label className="block text-xs font-black text-slate-700 mb-2 flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-sm">
                <Phone className="w-4 h-4 text-[#FF4B3E]" />
                أدخل رقم هاتفك المسجل عنا:
              </span>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                مباشر وبدون OTP 🔒
              </span>
            </label>

            <div className="flex gap-2">
              <input
                type="tel"
                placeholder="0786665090"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                dir="ltr"
                className="flex-1 bg-slate-50 border-2 border-slate-200 rounded-2xl px-4 py-3.5 text-slate-900 font-bold text-lg focus:bg-white focus:border-[#FF4B3E] focus:ring-2 focus:ring-[#FF4B3E]/20 transition-all outline-none text-right dir-ltr"
              />
              <button
                type="submit"
                className="bg-[#FF4B3E] hover:bg-[#e03d31] text-white font-black text-base px-6 py-3.5 rounded-2xl shadow-md shadow-[#FF4B3E]/20 transition-all cursor-pointer flex items-center gap-2 shrink-0"
              >
                <Search className="w-5 h-5" />
                <span>استعلام</span>
              </button>
            </div>
          </div>
        </form>

        {/* Warning if phone not found */}
        {errorMessage && (
          <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-4 text-amber-900 animate-in fade-in duration-150">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-extrabold text-base text-amber-900">تنبيه: {errorMessage}</h4>
                <p className="text-xs text-amber-800 font-medium mt-1">
                  إذا كنت عميلاً جديداً ولم تسجل بعد، تواصل معنا عبر الواتساب لإضافة رقمك وتجميع النقاط فوراً!
                </p>

                <a
                  href={adminWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>تواصل واتساب مع الإدارة لتسجيل الرقم</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* MATCHED CUSTOMER DISPLAY */}
      {searchedCustomer && (
        <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800 space-y-6 animate-in zoom-in-95 duration-200">
          
          {/* Customer Welcome Card */}
          <div className="text-center relative bg-gradient-to-b from-[#FF4B3E]/20 to-transparent p-6 rounded-2xl border border-[#FF4B3E]/30">
            <div className="w-16 h-16 rounded-full bg-[#FF4B3E] text-white mx-auto flex items-center justify-center text-3xl font-black shadow-lg shadow-[#FF4B3E]/40 mb-3">
              أبشر
            </div>
            <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-xs font-black px-3 py-1 rounded-full inline-block mb-2">
              حساب مفعل ومسجل ✅
            </span>
            <h3 className="text-2xl font-black text-white">{searchedCustomer.name}</h3>
            <p className="text-xs text-slate-400 font-mono mt-0.5 dir-ltr">{searchedCustomer.phone}</p>

            {/* Big Coral Points Badge */}
            <div className="mt-4 bg-[#FF4B3E] text-white p-5 rounded-2xl shadow-xl shadow-[#FF4B3E]/30 inline-block w-full max-w-xs mx-auto">
              <div className="text-xs font-bold text-white/90">رصيد نقاطك الحالي</div>
              <div className="text-5xl font-black tracking-tight mt-1">{searchedCustomer.points}</div>
              <div className="text-xs font-bold text-amber-200 mt-1">1 نقطة لكل 5 دنانير</div>
            </div>
          </div>

          {/* Reward Progress Bars */}
          <div className="space-y-3">
            <h4 className="text-sm font-extrabold text-slate-200 flex items-center gap-2">
              <Gift className="w-4 h-4 text-[#FF4B3E]" />
              <span>جوائزك المستحقة:</span>
            </h4>

            {/* Reward 1: 15 points */}
            <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-xs font-black text-[#FF4B3E]">الجائزة الأولى (15 نقطة)</span>
                  <h5 className="font-bold text-white text-sm">رحلة راكب مجانية 🎟️</h5>
                </div>
                <span
                  className={`text-xs font-black px-2.5 py-1 rounded-full ${
                    searchedCustomer.points >= 15
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {searchedCustomer.points >= 15 ? 'جاهزة للاستبدال! 🎉' : `${searchedCustomer.points} / 15`}
                </span>
              </div>
              <div className="w-full bg-slate-700 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-[#FF4B3E] h-full transition-all duration-500 rounded-full"
                  style={{
                    width: `${Math.min(100, Math.round((searchedCustomer.points / 15) * 100))}%`
                  }}
                />
              </div>
            </div>

            {/* Reward 2: 25 points */}
            <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <span className="text-xs font-black text-amber-400">الجائزة الكبرى (25 نقطة)</span>
                  <h5 className="font-bold text-white text-sm">سيارة كاملة مجانية (اربد 🚗 عمان)</h5>
                </div>
                <span
                  className={`text-xs font-black px-2.5 py-1 rounded-full ${
                    searchedCustomer.points >= 25
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                      : 'bg-slate-700 text-slate-300'
                  }`}
                >
                  {searchedCustomer.points >= 25 ? 'حققت الجائزة الكبرى! 🏆' : `${searchedCustomer.points} / 25`}
                </span>
              </div>
              <div className="w-full bg-slate-700 h-2.5 rounded-full overflow-hidden">
                <div
                  className="bg-amber-400 h-full transition-all duration-500 rounded-full"
                  style={{
                    width: `${Math.min(100, Math.round((searchedCustomer.points / 25) * 100))}%`
                  }}
                />
              </div>
            </div>
          </div>

          {/* Referral Rewards Box */}
          <div className="bg-gradient-to-r from-amber-500/15 via-rose-500/15 to-amber-500/15 border border-amber-500/30 rounded-2xl p-4.5 space-y-2.5 text-slate-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-400 shrink-0" />
                <h4 className="font-black text-sm text-amber-300">مكافآت الإحالة (ربح إضافي مع أصدقائك) 🎁</h4>
              </div>
              <span className="bg-amber-400/20 text-amber-300 text-[11px] font-black px-2.5 py-0.5 rounded-full border border-amber-400/30">
                دعوة أصدقائك
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              شارِك رقمنا مع أصدقائك واكسب نقاطاً مجانية! عند حجز أي صديق رحلته، يطلب منه إرسال رسالة تبدأ برقم هاتفك المسجل:
              <span className="font-mono font-black text-amber-300 bg-slate-800 px-2.5 py-0.5 rounded-lg border border-amber-500/30 mr-1.5 inline-block dir-ltr">
                {searchedCustomer.phone}
              </span>
            </p>
            <button
              type="button"
              onClick={() => {
                const text = `أبشر! احجز توصيلتك مع ابشر - فزعة الشمال وتجمع نقاط لرحلات مجانية! 🚗\nعند التواصل معهم، أرسل رسالتك تبدأ برقم هاتفي (${searchedCustomer.phone}) لنربح سوا! 🎁\nرابط متابعة النقاط: https://ebshir.com/p/${searchedCustomer.phone}`;
                window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-xs px-4 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm mt-1"
            >
              <Send className="w-3.5 h-3.5" />
              <span>مشاركة رابط ورقم الإحالة لأصدقائك عبر الواتساب 📲</span>
            </button>
          </div>

          {/* Past Trips Log */}
          <div className="space-y-2">
            <h4 className="text-xs font-extrabold text-slate-400 flex items-center justify-between">
              <span>سجل رحلاتك الأخيرة:</span>
              <span>مجموع الرحلات: {searchedCustomer.totalTrips}</span>
            </h4>

            {searchedCustomer.trips.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-4 bg-slate-800/40 rounded-xl">
                لا يوجد رحلات مسجلة بعد
              </p>
            ) : (
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {searchedCustomer.trips.map((trip) => (
                  <div
                    key={trip.id}
                    className="bg-slate-800/70 p-3 rounded-xl flex items-center justify-between text-xs border border-slate-700/50"
                  >
                    <div>
                      <span className="font-bold text-slate-200 block">
                        {trip.from} ⬅️ {trip.to}
                      </span>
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

          {/* Big WhatsApp Contact Button */}
          <div className="pt-2">
            <a
              href={adminWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold text-base py-4 px-4 rounded-2xl shadow-lg shadow-[#25D366]/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Send className="w-5 h-5" />
              <span>تواصل واتساب مع إدارة ابشر لاستبدال أو الاستفسار</span>
            </a>
          </div>

        </div>
      )}
    </div>
  );
};

