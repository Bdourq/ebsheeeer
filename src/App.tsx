import React, { useState, useEffect } from 'react';
import { Customer, Trip, WelcomeModalData, ReceiptModalData } from './types';
import {
  LOCAL_STORAGE_KEY,
  MOCK_CUSTOMERS,
  calculatePoints,
  generateWelcomeMessage,
  generateReceiptMessage
} from './utils/loyalty';

import { Header } from './components/Header';
import { RegisterCustomerForm } from './components/RegisterCustomerForm';
import { CustomerTable } from './components/CustomerTable';
import { WelcomeModal } from './components/WelcomeModal';
import { AddTripModal } from './components/AddTripModal';
import { ReceiptModal } from './components/ReceiptModal';
import { RedeemRewardModal } from './components/RedeemRewardModal';
import { CustomerPortalModal } from './components/CustomerPortalModal';
import { CustomerLoginPortal } from './components/CustomerLoginPortal';
import { Flame, Sparkles, RefreshCw, CheckCircle2, Award, Info, Phone } from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<'admin' | 'customer'>('admin');
  const [customers, setCustomers] = useState<Customer[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error reading localStorage', e);
    }
    return MOCK_CUSTOMERS;
  });

  const [welcomeModalData, setWelcomeModalData] = useState<WelcomeModalData | null>(null);
  const [receiptModalData, setReceiptModalData] = useState<ReceiptModalData | null>(null);
  const [activeTripCustomer, setActiveTripCustomer] = useState<Customer | null>(null);
  const [activeRedeemCustomer, setActiveRedeemCustomer] = useState<Customer | null>(null);
  const [activePortalCustomer, setActivePortalCustomer] = useState<Customer | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(customers));
    } catch (e) {
      console.error('Error saving to localStorage', e);
    }
  }, [customers]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // FLOW 1: Register New Customer
  const handleRegisterCustomer = (name: string, phone: string) => {
    const newCustomer: Customer = {
      id: `cust-${Date.now()}`,
      name,
      phone,
      totalSpent: 0,
      points: 0,
      totalTrips: 0,
      createdAt: new Date().toISOString(),
      lastTrip: 'لا يوجد رحلات بعد',
      trips: []
    };

    setCustomers((prev) => [newCustomer, ...prev]);

    // Generate exact welcome message
    const welcomeMsg = generateWelcomeMessage(name, phone);

    // IMMEDIATELY show Welcome Message Modal
    setWelcomeModalData({
      customer: newCustomer,
      message: welcomeMsg
    });

    showToast(`تم تسجيل العميل "${name}" بنجاح! 🔥`);
  };

  // FLOW 2: Add Trip
  const handleSaveTrip = (
    customerId: string,
    amount: number,
    from: string,
    to: string
  ) => {
    const newPoints = calculatePoints(amount);
    const nowFormatted = new Date().toLocaleDateString('ar-JO', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });

    let updatedCustomer: Customer | null = null;

    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id === customerId) {
          const newTrip: Trip = {
            id: `trip-${Date.now()}`,
            amount,
            points: newPoints,
            from,
            to,
            timestamp: nowFormatted
          };

          const totalPoints = c.points + newPoints;
          const totalSpent = c.totalSpent + amount;
          const totalTrips = c.totalTrips + 1;

          updatedCustomer = {
            ...c,
            points: totalPoints,
            totalSpent,
            totalTrips,
            lastTrip: `${from} ⬅️ ${to} (${nowFormatted})`,
            trips: [newTrip, ...c.trips]
          };

          return updatedCustomer;
        }
        return c;
      })
    );

    setActiveTripCustomer(null);

    // Generate Receipt Message & show Modal immediately
    if (updatedCustomer) {
      const receiptMsg = generateReceiptMessage(
        (updatedCustomer as Customer).name,
        (updatedCustomer as Customer).phone,
        from,
        to,
        amount,
        newPoints,
        (updatedCustomer as Customer).points
      );

      setReceiptModalData({
        customer: updatedCustomer,
        trip: {
          id: `trip-${Date.now()}`,
          amount,
          points: newPoints,
          from,
          to,
          timestamp: nowFormatted
        },
        message: receiptMsg
      });

      showToast(`تم إضافة توصيلة بـ ${amount} د.أ (+${newPoints} نقاط)!`);
    }
  };

  // Redeem Reward Handler
  const handleRedeemReward = (
    customerId: string,
    pointsToRedeem: number,
    rewardTitle: string
  ) => {
    setCustomers((prev) =>
      prev.map((c) => {
        if (c.id === customerId) {
          return {
            ...c,
            points: Math.max(0, c.points - pointsToRedeem)
          };
        }
        return c;
      })
    );

    setActiveRedeemCustomer(null);
    showToast(`تم استبدال المكافأة بنجاح! خصم ${pointsToRedeem} نقطة.`);
  };

  // Resend Welcome Message
  const handleResendWelcome = (customer: Customer) => {
    const welcomeMsg = generateWelcomeMessage(customer.name, customer.phone);
    setWelcomeModalData({
      customer,
      message: welcomeMsg
    });
  };

  // Delete Customer
  const handleDeleteCustomer = (customerId: string) => {
    if (window.confirm('هل أنت تأكد من رغبتك في حذف هذا العميل؟')) {
      setCustomers((prev) => prev.filter((c) => c.id !== customerId));
      showToast('تم حذف العميل بنجاح.');
    }
  };

  // Reset demo data helper
  const handleResetDemoData = () => {
    if (window.confirm('هل تريد إعادة تعيين بيانات نظام ابشر إلى العملاء الافتراضيين؟')) {
      setCustomers(MOCK_CUSTOMERS);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(MOCK_CUSTOMERS));
      showToast('تمت إعادة تعيين البيانات الافتراضية.');
    }
  };

  // Quick stats
  const totalCustomers = customers.length;
  const totalTrips = customers.reduce((acc, c) => acc + c.totalTrips, 0);
  const totalPoints = customers.reduce((acc, c) => acc + c.points, 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-['Cairo',sans-serif] flex flex-col">
      {/* Header */}
      <Header
        totalCustomers={totalCustomers}
        totalTrips={totalTrips}
        totalPoints={totalPoints}
        currentView={currentView}
        onViewChange={(v) => setCurrentView(v)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        
        {/* Info Banner & Rules Reminder */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl p-4 sm:p-5 shadow-lg border border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#FF4B3E] text-white flex items-center justify-center font-black text-lg tracking-tighter shrink-0 shadow-md shadow-[#FF4B3E]/30 border border-white/20">
              أبشر
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white">
                نظام الولاء - ابشر فزعة الشمال (اربد - عمان والعكس)
              </h2>
              <p className="text-xs text-slate-300 font-medium mt-0.5">
                قاعدة النقاط: <strong className="text-amber-300">1 نقطة = 5 JOD</strong> • 15 نقطة = رحلة راكب مجانية • 25 نقطة = سيارة كاملة مجانية
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleResetDemoData}
              className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-bold px-3 py-2 rounded-xl border border-slate-700 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>إعادة تعيين التجربة</span>
            </button>
          </div>
        </div>

        {currentView === 'customer' ? (
          <CustomerLoginPortal
            customers={customers}
            onBackToAdmin={() => setCurrentView('admin')}
          />
        ) : (
          <>
            {/* FLOW 1: Registration Form & POS Quick Express */}
            <RegisterCustomerForm
              customers={customers}
              onRegister={handleRegisterCustomer}
              onAddTrip={handleSaveTrip}
              existingPhones={customers.map((c) => c.phone)}
            />

            {/* ADMIN VIEW: Main Table */}
            <CustomerTable
              customers={customers}
              onAddTripClick={(customer) => setActiveTripCustomer(customer)}
              onRedeemClick={(customer) => setActiveRedeemCustomer(customer)}
              onViewPortal={(customer) => setActivePortalCustomer(customer)}
              onResendWelcome={handleResendWelcome}
              onDeleteCustomer={handleDeleteCustomer}
            />
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs font-semibold text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>نظام ابشر - فزعة الشمال © {new Date().getFullYear()}</span>
          <span className="text-[#FF4B3E] font-bold dir-ltr">
            ebshir.com • 078 666 5090
          </span>
        </div>
      </footer>

      {/* MODALS */}
      {/* 1. Welcome Modal */}
      <WelcomeModal
        data={welcomeModalData}
        onClose={() => setWelcomeModalData(null)}
      />

      {/* 2. Add Trip Modal */}
      <AddTripModal
        customer={activeTripCustomer}
        onClose={() => setActiveTripCustomer(null)}
        onSaveTrip={handleSaveTrip}
      />

      {/* 3. Receipt Modal */}
      <ReceiptModal
        data={receiptModalData}
        onClose={() => setReceiptModalData(null)}
      />

      {/* 4. Redeem Reward Modal */}
      <RedeemRewardModal
        customer={activeRedeemCustomer}
        onClose={() => setActiveRedeemCustomer(null)}
        onRedeem={handleRedeemReward}
      />

      {/* 5. Customer Portal Preview Modal */}
      <CustomerPortalModal
        customer={activePortalCustomer}
        onClose={() => setActivePortalCustomer(null)}
      />

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 left-5 z-50 bg-slate-900 text-white font-extrabold text-xs px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-2 animate-in slide-in-from-bottom-5">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
