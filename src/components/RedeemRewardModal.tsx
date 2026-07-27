import React, { useState } from 'react';
import { Gift, X, CheckCircle2, AlertCircle, Bot, Loader2 } from 'lucide-react';
import { Customer } from '../types';
import { sendUltraMsgWhatsApp } from '../utils/ultramsg';

interface RedeemRewardModalProps {
  customer: Customer | null;
  onClose: () => void;
  onRedeem: (customerId: string, pointsToRedeem: number, rewardTitle: string) => void;
}

export const RedeemRewardModal: React.FC<RedeemRewardModalProps> = ({
  customer,
  onClose,
  onRedeem
}) => {
  const [selectedReward, setSelectedReward] = useState<15 | 25>(
    customer && customer.points >= 25 ? 25 : 15
  );
  const [sendWhatsAppMessage, setSendWhatsAppMessage] = useState(true);
  const [isSending, setIsSending] = useState(false);

  if (!customer) return null;

  const canRedeem15 = customer.points >= 15;
  const canRedeem25 = customer.points >= 25;

  const handleRedeem = async () => {
    let rewardText = '';
    let pts = 15;

    if (selectedReward === 15 && canRedeem15) {
      pts = 15;
      rewardText = 'رحلة راكب مجانية 🎟️';
    } else if (selectedReward === 25 && canRedeem25) {
      pts = 25;
      rewardText = 'سيارة كاملة مجانية (اربد-عمان) 🚗';
    } else {
      return;
    }

    if (sendWhatsAppMessage) {
      setIsSending(true);
      const remainingPoints = customer.points - pts;
      const message = `أبشر يا ${customer.name}! 🎁
تم استبدال ${pts} نقطة بنجاح واستلام مكافأتك: ${rewardText}.
رصيد نقاطك المتبقي: ${remainingPoints} نقطة.
شكراً لاختيارك ابشر - فزعة الشمال ⚡
تابع نقاطك: ebshir.com/p/${customer.phone}`;

      await sendUltraMsgWhatsApp(customer.phone, message);
      setIsSending(false);
    }

    onRedeem(customer.id, pts, `استبدال ${pts} نقطة - ${rewardText}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div 
        className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-100 overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-amber-500 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center font-bold">
              <Gift className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">استبدال النقاط بجائزة</h3>
              <p className="text-xs text-amber-100">العميل: {customer.name} ({customer.points} نقطة)</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white bg-black/10 hover:bg-black/20 rounded-full p-1.5 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-xs font-bold text-slate-600">اختر الجائزة المراد تقديمها للعميل:</p>

          <div className="space-y-2.5">
            {/* Reward Option 1: 15 Points */}
            <div
              onClick={() => canRedeem15 && setSelectedReward(15)}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                selectedReward === 15 && canRedeem15
                  ? 'border-[#FF4B3E] bg-[#FF4B3E]/5'
                  : !canRedeem15
                  ? 'opacity-50 border-slate-200 bg-slate-50 cursor-not-allowed'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div>
                <span className="text-xs font-extrabold text-[#FF4B3E] block">15 نقطة</span>
                <h4 className="font-extrabold text-slate-900 text-sm mt-0.5">رحلة راكب مجانية</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">تخصم 15 نقطة من رصيد العميل</p>
              </div>
              {canRedeem15 ? (
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedReward === 15
                      ? 'border-[#FF4B3E] bg-[#FF4B3E] text-white'
                      : 'border-slate-300'
                  }`}
                >
                  {selectedReward === 15 && <CheckCircle2 className="w-4 h-4" />}
                </div>
              ) : (
                <span className="text-[11px] text-rose-600 font-bold bg-rose-50 px-2 py-0.5 rounded">
                  يلزم {15 - customer.points} نقطة إضافية
                </span>
              )}
            </div>

            {/* Reward Option 2: 25 Points */}
            <div
              onClick={() => canRedeem25 && setSelectedReward(25)}
              className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                selectedReward === 25 && canRedeem25
                  ? 'border-[#FF4B3E] bg-[#FF4B3E]/5'
                  : !canRedeem25
                  ? 'opacity-50 border-slate-200 bg-slate-50 cursor-not-allowed'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div>
                <span className="text-xs font-extrabold text-[#FF4B3E] block">25 نقطة</span>
                <h4 className="font-extrabold text-slate-900 text-sm mt-0.5">سيارة كاملة مجانية (اربد - عمان والعكس)</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">تخصم 25 نقطة من رصيد العميل</p>
              </div>
              {canRedeem25 ? (
                <div
                  className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    selectedReward === 25
                      ? 'border-[#FF4B3E] bg-[#FF4B3E] text-white'
                      : 'border-slate-300'
                  }`}
                >
                  {selectedReward === 25 && <CheckCircle2 className="w-4 h-4" />}
                </div>
              ) : (
                <span className="text-[11px] text-rose-600 font-bold bg-rose-50 px-2 py-0.5 rounded">
                  يلزم {25 - customer.points} نقطة إضافية
                </span>
              )}
            </div>
          </div>

          {/* UltraMsg Auto-Send Checkbox */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-800">
              <input
                type="checkbox"
                checked={sendWhatsAppMessage}
                onChange={(e) => setSendWhatsAppMessage(e.target.checked)}
                className="w-4 h-4 rounded text-[#FF4B3E] focus:ring-[#FF4B3E] accent-[#FF4B3E]"
              />
              <span className="flex items-center gap-1.5">
                <Bot className="w-4 h-4 text-emerald-600" />
                إرسال إشعار استبدال الجائزة تلقائياً عبر UltraMsg 🚀
              </span>
            </label>
          </div>

          {!canRedeem15 && (
            <div className="bg-amber-50 border border-amber-200 text-amber-900 text-xs p-3 rounded-xl flex items-center gap-2 font-bold">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>العميل لم يصل إلى 15 نقطة بعد لحجز مكافأة مجانية.</span>
            </div>
          )}

          <div className="pt-2">
            <button
              onClick={handleRedeem}
              disabled={!canRedeem15 || isSending}
              className={`w-full py-3.5 px-4 rounded-xl font-extrabold text-sm transition-all cursor-pointer flex items-center justify-center gap-2 ${
                canRedeem15
                  ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-md shadow-amber-500/20'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              {isSending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>جاري إرسال الإشعار وتأكيد الجائزة...</span>
                </>
              ) : (
                <>
                  <Gift className="w-4 h-4" />
                  <span>تأكيد استبدال الخصم والجائزة 🔥</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

