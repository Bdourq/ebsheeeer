import React, { useState, useEffect } from 'react';
import { Copy, Check, Send, X, CheckCircle2, Gift, Bot, Loader2, AlertCircle } from 'lucide-react';
import { ReceiptModalData } from '../types';
import { formatWhatsAppPhone } from '../utils/loyalty';
import { sendUltraMsgWhatsApp } from '../utils/ultramsg';

interface ReceiptModalProps {
  data: ReceiptModalData | null;
  onClose: () => void;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ data, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [sendingUltraMsg, setSendingUltraMsg] = useState(false);
  const [ultraMsgResult, setUltraMsgResult] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    if (data && !ultraMsgResult && !sendingUltraMsg) {
      handleAutoSendUltraMsg();
    }
  }, [data]);

  if (!data) return null;

  const { customer, trip, message } = data;
  const whatsappPhone = formatWhatsAppPhone(customer.phone);
  const whatsappUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleWhatsApp = () => {
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleAutoSendUltraMsg = async () => {
    setSendingUltraMsg(true);
    setUltraMsgResult(null);

    const res = await sendUltraMsgWhatsApp(customer.phone, message);
    setSendingUltraMsg(false);

    if (res.success) {
      setUltraMsgResult({
        success: true,
        message: `تم إرسال وصل الرحلة تلقائياً بنجاح لـ ${customer.name} عبر UltraMsg! 🚀`
      });
    } else {
      setUltraMsgResult({
        success: false,
        message: `تعذر الإرسال: ${res.error || 'يرجى التأكد من اتصال سيرفر UltraMsg'}`
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-100 overflow-hidden relative flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-emerald-600 text-white p-5 relative overflow-hidden shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 left-4 text-white/80 hover:text-white bg-black/10 hover:bg-black/20 rounded-full p-1.5 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-1 text-emerald-200 font-extrabold text-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-200" />
            <span>تم إضافة الرحلة وإصدار الوصل!</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
            وصل الرحلة - {customer.name}
          </h3>
          <p className="text-xs text-white/90 font-medium mt-1">
            + {trip.points} نقاط جديدة | إجمالي النقاط الحالي: {customer.points} نقطة
          </p>
        </div>

        {/* Message Box */}
        <div className="p-5 overflow-y-auto space-y-3">
          <div className="bg-slate-50 border-2 border-slate-200 rounded-xl p-4 font-bold text-slate-800 leading-relaxed text-sm whitespace-pre-line">
            {message}
          </div>

          {/* UltraMsg Result Alert */}
          {ultraMsgResult && (
            <div
              className={`p-3 rounded-xl border text-xs font-black flex items-center gap-2 ${
                ultraMsgResult.success
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-rose-50 border-rose-300 text-rose-800'
              }`}
            >
              {ultraMsgResult.success ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              )}
              <span>{ultraMsgResult.message}</span>
            </div>
          )}

          {customer.points >= 15 && (
            <div className="bg-[#FF4B3E]/10 border border-[#FF4B3E]/30 text-[#FF4B3E] font-bold text-xs p-3 rounded-xl flex items-center gap-2">
              <Gift className="w-5 h-5 shrink-0" />
              <span>
                العميل مؤهل الآن للحصول على رحلة مجانية! يمكنك استبدال 15 أو 25 نقطة من جدول العملاء.
              </span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col gap-2 shrink-0">
          {/* Main UltraMsg Automated Button */}
          <button
            onClick={handleAutoSendUltraMsg}
            disabled={sendingUltraMsg}
            className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-black py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer text-sm disabled:opacity-50"
          >
            {sendingUltraMsg ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>جاري إرسال الوصل تلقائياً عبر UltraMsg...</span>
              </>
            ) : (
              <>
                <Bot className="w-4 h-4 text-amber-300" />
                <span>إرسال الوصل تلقائياً عبر الواتساب API 🚀</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="flex-1 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 font-extrabold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer text-xs"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-700">تم النسخ!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-600" />
                  <span>نسخ النص</span>
                </>
              )}
            </button>

            <button
              onClick={handleWhatsApp}
              className="flex-1 bg-[#25D366] hover:bg-[#20bd5a] text-white font-extrabold py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5 shadow-xs transition-all cursor-pointer text-xs"
            >
              <Send className="w-3.5 h-3.5" />
              <span>تطبيق الواتساب</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

