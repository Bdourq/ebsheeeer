import React from 'react';
import { Crown, Phone, Users, Car, Shield, Sparkles, Bot, Award } from 'lucide-react';

interface HeaderProps {
  totalCustomers: number;
  totalTrips: number;
  totalPoints: number;
  currentView: 'admin' | 'customer';
  onViewChange: (view: 'admin' | 'customer') => void;
}

export const Header: React.FC<HeaderProps> = ({
  totalCustomers,
  totalTrips,
  totalPoints,
  currentView,
  onViewChange
}) => {
  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          
          {/* Logo & Brand Info */}
          <div className="flex items-center justify-between w-full lg:w-auto">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-2xl bg-[#FF4B3E] flex items-center justify-center text-white shadow-lg shadow-[#FF4B3E]/30 shrink-0 font-black text-2xl tracking-tighter">
                أبشر
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                    ابشر <span className="text-[#FF4B3E]">- فزعة الشمال</span>
                  </h1>
                  <span className="bg-gradient-to-r from-[#FF4B3E]/20 to-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-black px-2.5 py-0.5 rounded-full flex items-center gap-1.5 shrink-0">
                    <Crown className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20 shrink-0" />
                    <span>نظام الولاء الذكي</span>
                  </span>
                </div>
                <p className="text-xs font-semibold text-slate-400 flex items-center gap-2 mt-0.5">
                  <span>رحلات اربد - عمان والعكس</span>
                  <span className="text-slate-600">•</span>
                  <a
                    href="https://wa.me/962786665090"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 dir-ltr text-slate-300 hover:text-[#25D366] transition-colors font-mono font-bold"
                  >
                    <Phone className="w-3 h-3 text-[#25D366]" />
                    078 666 5090
                  </a>
                </p>
              </div>
            </div>

            {/* Mobile View Switcher */}
            <div className="lg:hidden bg-slate-800 p-1 rounded-xl flex items-center gap-1 border border-slate-700">
              <button
                onClick={() => onViewChange('admin')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  currentView === 'admin'
                    ? 'bg-[#FF4B3E] text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                الإدارة
              </button>
              <button
                onClick={() => onViewChange('customer')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  currentView === 'customer'
                    ? 'bg-[#FF4B3E] text-white shadow-xs'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                العملاء
              </button>
            </div>
          </div>

          {/* View Switcher Tabs & Quick Metrics (Desktop) */}
          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-between lg:justify-end pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-800">
            {/* WhatsApp API Status Badge */}
            <div className="hidden sm:flex items-center gap-1.5 bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold px-3 py-1.5 rounded-xl">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
              <Bot className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>خدمة واتساب الآلية ⚡</span>
            </div>

            {/* View Switcher */}
            <div className="hidden lg:flex bg-slate-800 p-1 rounded-2xl border border-slate-700 items-center gap-1">
              <button
                onClick={() => onViewChange('admin')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                  currentView === 'admin'
                    ? 'bg-[#FF4B3E] text-white shadow-md shadow-[#FF4B3E]/20'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
                <span>لوحة الإدارة والتسجيل (POS)</span>
              </button>
              <button
                onClick={() => onViewChange('customer')}
                className={`px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                  currentView === 'customer'
                    ? 'bg-[#FF4B3E] text-white shadow-md shadow-[#FF4B3E]/20'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>بوابة العميل (FLOW 3)</span>
              </button>
            </div>

            {/* Metrics Bar */}
            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
              <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl px-3 py-1.5 text-center flex-1 sm:flex-none min-w-[85px]">
                <div className="text-[10px] font-bold text-slate-400 flex items-center justify-center gap-1">
                  <Users className="w-3 h-3 text-slate-400" />
                  <span>العملاء</span>
                </div>
                <div className="text-sm font-black text-white">{totalCustomers}</div>
              </div>

              <div className="bg-slate-800/80 border border-slate-700/80 rounded-xl px-3 py-1.5 text-center flex-1 sm:flex-none min-w-[85px]">
                <div className="text-[10px] font-bold text-slate-400 flex items-center justify-center gap-1">
                  <Car className="w-3 h-3 text-slate-400" />
                  <span>الرحلات</span>
                </div>
                <div className="text-sm font-black text-white">{totalTrips}</div>
              </div>

              <div className="bg-[#FF4B3E]/15 border border-[#FF4B3E]/30 rounded-xl px-3.5 py-1.5 text-center flex-1 sm:flex-none min-w-[95px]">
                <div className="text-[10px] font-bold text-[#FF4B3E] flex items-center justify-center gap-1">
                  <Award className="w-3 h-3" />
                  <span>مجموع النقاط</span>
                </div>
                <div className="text-sm font-black text-[#FF4B3E]">{totalPoints}</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};

