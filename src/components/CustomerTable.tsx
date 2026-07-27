import React, { useState } from 'react';
import {
  Search,
  Plus,
  ChevronDown,
  ChevronUp,
  Gift,
  Calendar,
  Phone,
  MessageSquare,
  Award,
  Sparkles,
  ExternalLink,
  Trash2,
  Send,
  CheckCircle,
  Car,
  Copy
} from 'lucide-react';
import { Customer, Trip } from '../types';
import { formatWhatsAppPhone } from '../utils/loyalty';

interface CustomerTableProps {
  customers: Customer[];
  onAddTripClick: (customer: Customer) => void;
  onRedeemClick: (customer: Customer) => void;
  onViewPortal: (customer: Customer) => void;
  onResendWelcome: (customer: Customer) => void;
  onDeleteCustomer: (customerId: string) => void;
}

export const CustomerTable: React.FC<CustomerTableProps> = ({
  customers,
  onAddTripClick,
  onRedeemClick,
  onViewPortal,
  onResendWelcome,
  onDeleteCustomer
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCustomerId, setExpandedCustomerId] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<'all' | 'reward_ready'>('all');

  // Filter customers by name or phone instantly
  const filteredCustomers = customers.filter((cust) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      cust.name.toLowerCase().includes(query) ||
      cust.phone.includes(query) ||
      cust.phone.replace(/\s+/g, '').includes(query);

    if (filterType === 'reward_ready') {
      return matchesSearch && cust.points >= 15;
    }

    return matchesSearch;
  });

  const rewardReadyCount = customers.filter((c) => c.points >= 15).length;

  const toggleExpand = (id: string) => {
    setExpandedCustomerId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-4">
      {/* Search & Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Search Input */}
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="ابحث باسم العميل أو رقم الهاتف (07...)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-10 pl-4 py-2.5 text-slate-900 font-bold text-sm focus:bg-white focus:border-[#FF4B3E] focus:ring-2 focus:ring-[#FF4B3E]/20 transition-all outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-slate-600 bg-slate-200 rounded-full w-5 h-5 flex items-center justify-center cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>

        {/* Quick Filter Tabs */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              filterType === 'all'
                ? 'bg-slate-900 text-white shadow-xs'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <span>جميع العملاء</span>
            <span className="bg-slate-700/40 text-xs px-2 py-0.2 rounded-full font-bold text-white">
              {customers.length}
            </span>
          </button>

          <button
            onClick={() => setFilterType('reward_ready')}
            className={`px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
              filterType === 'reward_ready'
                ? 'bg-[#FF4B3E] text-white shadow-md shadow-[#FF4B3E]/20'
                : 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'
            }`}
          >
            <Gift className="w-3.5 h-3.5 text-amber-500" />
            <span>مستحقي المكافآت (15+ نقطة)</span>
            {rewardReadyCount > 0 && (
              <span className="bg-amber-400 text-slate-900 text-xs font-black px-2 py-0.2 rounded-full">
                {rewardReadyCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Main Customers Table */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden">
        {filteredCustomers.length === 0 ? (
          <div className="p-12 text-center">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 mx-auto flex items-center justify-center mb-3">
              <Search className="w-7 h-7" />
            </div>
            <h3 className="text-base font-black text-slate-800">لا يوجد عملاء مطابقين للبحث</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto font-medium">
              تأكد من رقم الهاتف أو الاسم المكتوب، أو أضف عميلاً جديداً من نموذج التسجيل أعلاه.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-slate-50/90 border-b border-slate-200 text-[11px] font-black text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-4">اسم العميل ورقم التواصل</th>
                  <th className="py-3.5 px-4 text-center">الرحلات</th>
                  <th className="py-3.5 px-4 text-center">المجموع (د.أ)</th>
                  <th className="py-3.5 px-4 text-center">رصيد النقاط</th>
                  <th className="py-3.5 px-4">التقدم للمكافأة</th>
                  <th className="py-3.5 px-4">آخر نشاط</th>
                  <th className="py-3.5 px-4 text-left">إجراءات الإدارة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-bold text-sm">
                {filteredCustomers.map((cust) => {
                  const isExpanded = expandedCustomerId === cust.id;
                  const points = cust.points;

                  // Progress math
                  let nextGoal = 15;
                  if (points >= 15 && points < 25) nextGoal = 25;
                  if (points >= 25) nextGoal = 25;

                  const progressPct = Math.min(100, Math.round((points / nextGoal) * 100));
                  const whatsappPhone = formatWhatsAppPhone(cust.phone);

                  return (
                    <React.Fragment key={cust.id}>
                      <tr className={`hover:bg-slate-50/80 transition-colors ${isExpanded ? 'bg-slate-50' : ''}`}>
                        {/* 1. Name & Phone */}
                        <td className="py-3.5 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-black text-base shrink-0 shadow-xs">
                              {cust.name.slice(0, 1)}
                            </div>
                            <div>
                              <div className="font-black text-slate-900 text-base flex items-center gap-1.5">
                                <span>{cust.name}</span>
                                {cust.points >= 25 ? (
                                  <span className="bg-amber-100 text-amber-900 text-[10px] font-black px-2 py-0.5 rounded-md border border-amber-300">
                                    سيارة كاملة 🏆
                                  </span>
                                ) : cust.points >= 15 ? (
                                  <span className="bg-emerald-100 text-emerald-900 text-[10px] font-black px-2 py-0.5 rounded-md border border-emerald-300">
                                    راكب مجاني 🎟️
                                  </span>
                                ) : null}
                              </div>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span className="text-xs font-mono font-bold text-slate-500 dir-ltr inline-block">
                                  {cust.phone}
                                </span>
                                <a
                                  href={`https://wa.me/${whatsappPhone}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="محادثة واتساب مباشرة"
                                  className="inline-flex items-center gap-1 bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 px-1.5 py-0.5 rounded text-[10px] font-bold transition-colors"
                                >
                                  <Send className="w-3 h-3" />
                                  <span>واتساب</span>
                                </a>
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* 2. Total Trips */}
                        <td className="py-3.5 px-4 text-center">
                          <span className="inline-flex items-center justify-center bg-slate-100 text-slate-800 font-extrabold px-2.5 py-1 rounded-xl text-xs border border-slate-200">
                            {cust.totalTrips} رحلات
                          </span>
                        </td>

                        {/* 3. Total Spent */}
                        <td className="py-3.5 px-4 text-center font-black text-slate-800 text-sm">
                          {cust.totalSpent} <span className="text-xs font-semibold text-slate-500">د.أ</span>
                        </td>

                        {/* 4. Current Points (Big Coral Badge) */}
                        <td className="py-3.5 px-4 text-center">
                          <div className="inline-flex flex-col items-center">
                            <span className="bg-[#FF4B3E] text-white font-black text-base px-3.5 py-1 rounded-xl shadow-xs tracking-tight min-w-[56px] text-center">
                              {cust.points}
                            </span>
                            <span className="text-[10px] font-bold text-slate-400 mt-0.5">نقطة</span>
                          </div>
                        </td>

                        {/* 5. Progress Bar */}
                        <td className="py-3.5 px-4 min-w-[170px]">
                          <div>
                            <div className="flex justify-between text-xs font-bold mb-1">
                              <span className="text-slate-600">
                                {points < 15
                                  ? `باقي ${15 - points} لرحلة مجانية`
                                  : points < 25
                                  ? `باقي ${25 - points} لسيارة كاملة`
                                  : 'مؤهل لسيارة كاملة! 🏆'}
                              </span>
                              <span className="text-[#FF4B3E] font-black">{points}/{nextGoal}</span>
                            </div>
                            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200">
                              <div
                                className={`h-full transition-all duration-300 rounded-full ${
                                  points >= 25 ? 'bg-amber-400' : 'bg-[#FF4B3E]'
                                }`}
                                style={{ width: `${progressPct}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* 6. Last Trip */}
                        <td className="py-3.5 px-4 text-xs font-semibold text-slate-500">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>{cust.lastTrip || 'لا يوجد'}</span>
                          </div>
                        </td>

                        {/* 7. Action Buttons */}
                        <td className="py-3.5 px-4 text-left">
                          <div className="flex items-center justify-end gap-1.5">
                            {/* Primary Button: + توصيلة جديدة */}
                            <button
                              onClick={() => onAddTripClick(cust)}
                              className="bg-[#FF4B3E] hover:bg-[#e03d31] text-white font-extrabold text-xs px-3 py-2 rounded-xl shadow-xs transition-all flex items-center gap-1 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              <span>رحلة جديدة</span>
                            </button>

                            {/* Redeem Reward Button if >= 15 pts */}
                            {cust.points >= 15 && (
                              <button
                                onClick={() => onRedeemClick(cust)}
                                title="استبدال النقاط بمكافأة"
                                className="bg-amber-500 hover:bg-amber-600 text-white font-black text-xs px-2.5 py-2 rounded-xl shadow-xs transition-all flex items-center gap-1 cursor-pointer animate-pulse"
                              >
                                <Gift className="w-3.5 h-3.5" />
                                <span>استبدال</span>
                              </button>
                            )}

                            {/* Toggle Trip Log */}
                            <button
                              onClick={() => toggleExpand(cust.id)}
                              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs px-2.5 py-2 rounded-xl transition-all flex items-center gap-1 cursor-pointer"
                            >
                              <span>السجل</span>
                              {isExpanded ? (
                                <ChevronUp className="w-3.5 h-3.5 text-slate-500" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
                              )}
                            </button>

                            {/* Customer Portal Link */}
                            <button
                              onClick={() => onViewPortal(cust)}
                              title="معاينة صفحة العميل (رابط النسبة)"
                              className="p-2 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all cursor-pointer"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </button>

                            {/* Resend Welcome Message */}
                            <button
                              onClick={() => onResendWelcome(cust)}
                              title="رسالة الترحيب والاشتراك"
                              className="p-2 text-slate-600 hover:text-[#FF4B3E] bg-slate-100 hover:bg-slate-200 rounded-xl transition-all cursor-pointer"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                            </button>

                            {/* Delete Customer */}
                            <button
                              onClick={() => onDeleteCustomer(cust.id)}
                              title="حذف العميل"
                              className="p-2 text-slate-400 hover:text-rose-600 bg-slate-100 hover:bg-rose-50 rounded-xl transition-all cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>

                      {/* INLINE EXPANSION: سجل الرحلات */}
                      {isExpanded && (
                        <tr className="bg-slate-100/70 border-b border-slate-200">
                          <td colSpan={7} className="p-4">
                            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
                              <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-100">
                                <h4 className="font-black text-sm text-slate-900 flex items-center gap-2">
                                  <Sparkles className="w-4 h-4 text-[#FF4B3E]" />
                                  <span>تفاصيل رحلات العميل: {cust.name}</span>
                                </h4>
                                <span className="text-xs font-semibold text-slate-500">
                                  رابط النقاط:{' '}
                                  <strong className="text-slate-800 dir-ltr font-mono bg-slate-100 px-2 py-0.5 rounded">
                                    ebshir.com/p/{cust.phone}
                                  </strong>
                                </span>
                              </div>

                              {cust.trips.length === 0 ? (
                                <p className="text-xs text-slate-500 py-3 text-center">
                                  لا يوجد رحلات مضافة لهذا العميل بعد. أضف رحلة جديدة من زر "رحلة جديدة".
                                </p>
                              ) : (
                                <div className="overflow-x-auto">
                                  <table className="w-full text-right text-xs">
                                    <thead>
                                      <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 font-extrabold">
                                        <th className="py-2 px-3">#</th>
                                        <th className="py-2 px-3">التاريخ والوقت</th>
                                        <th className="py-2 px-3">المسار</th>
                                        <th className="py-2 px-3 text-center">المبلغ</th>
                                        <th className="py-2 px-3 text-center">النقاط المكتسبة</th>
                                      </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100 font-semibold">
                                      {cust.trips.map((t, idx) => (
                                        <tr key={t.id || idx} className="hover:bg-slate-50">
                                          <td className="py-2.5 px-3 text-slate-400 font-mono">{idx + 1}</td>
                                          <td className="py-2.5 px-3 text-slate-700">{t.timestamp}</td>
                                          <td className="py-2.5 px-3 text-slate-900 font-bold">
                                            {t.from} ⬅️ {t.to}
                                          </td>
                                          <td className="py-2.5 px-3 text-center font-black text-slate-800">
                                            {t.amount} د.أ
                                          </td>
                                          <td className="py-2.5 px-3 text-center">
                                            <span className="inline-block bg-[#FF4B3E]/10 text-[#FF4B3E] font-black px-2 py-0.5 rounded-md">
                                              +{t.points} نقاط
                                            </span>
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

