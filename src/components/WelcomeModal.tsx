import React, { useState, useEffect } from 'react';
import { Copy, Check, Send, X, Flame, Sparkles, Bot, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { WelcomeModalData } from '../types';
import { formatWhatsAppPhone } from '../utils/loyalty';
import { sendUltraMsgWhatsApp } from '../utils/ultramsg';

interface WelcomeModalProps {
  data: WelcomeModalData | null;
  onClose: () => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({ data, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [sendingUltraMsg, setSendingUltraMsg] = useState(false);
  const [ultraMsgResult, setUltraMsgResult] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    if (data && !ultraMsgResult && !sendingUltraMsg) {
      handleAutoSendUltraMsg();
    }
  }, [data]);

  if (!data) return null;

  const { customer, message } = data;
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
        message: `تم إرسال الرسالة الترحيبية تلقائياً بنجاح لـ ${customer.name} via UltraMsg! 🚀`
      });
    } else {
      setUltraMsgResult({
        success: false,
        message: `تعذر الإرسال التلقائي: ${res.error || 'يرجى التحقق من سيرفر UltraMsg'}`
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
        <div className="bg-[#FF4B3E] text-white p-5 relative overflow-hidden shrink-0">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />
          <button
            onClick={onClose}
            className="absolute top-4 left-4 text-white/80 hover:text-white bg-black/10 hover:bg-black/20 rounded-full p-1.5 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-1 text-amber-300 font-extrabold text-xs">
            <Flame className="w-4 h-4 fill-amber-300" />
            <span>تم التسجيل بنجاح في نظام ابشر!</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
            رسالة الترحيب بالعميل: {customer.name}
          </h3>
          <p className="text-xs text-white/90 font-medium mt-1">
            أرسل الرسالة تلقائياً عبر UltraMsg API أو افتح تطبيق الواتساب ⚡
          </p>
        </div>

        {/* Message Content Box */}
        <div className="p-5 overflow-y-auto space-y-3">
          <div className="bg-slate-50 border-2 border-slate-200 rounded-xl p-4 font-bold text-slate-800 leading-relaxed text-sm whitespace-pre-line relative">
            {message}
          </div>

          {/* UltraMsg Feedback Badge */}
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

          <div className="bg-amber-50 border border-amber-200 text-amber-900 text-xs rounded-xl p-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              رابط العميل المباشر: <strong className="dir-ltr inline-block text-amber-900">ebshir.com/p/{customer.phone}</strong>
            </span>
          </div>
        </div>

        {/* Actions Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col gap-2 shrink-0">
          {/* Main UltraMsg Automated Send Button */}
          <button
            onClick={handleAutoSendUltraMsg}
            disabled={sendingUltraMsg}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer text-sm disabled:opacity-50"
          >
            {sendingUltraMsg ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                <span>جاري الإرسال التلقائي عبر UltraMsg...</span>
              </>
            ) : (
              <>
                <Bot className="w-4 h-4 text-emerald-400" />
                <span>إرسال تلقائي مباشر عبر الواتساب API 🚀</span>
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

