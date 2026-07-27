import { Customer, Trip } from '../types';

export const LOCAL_STORAGE_KEY = 'ebshir_loyalty_customers_v3';

export const formatWhatsAppPhone = (phone: string): string => {
  const clean = phone.replace(/\D/g, '');
  const phoneWithout0 = clean.startsWith('0') ? clean.slice(1) : clean;
  return `962${phoneWithout0}`;
};

export const calculatePoints = (amount: number): number => {
  if (isNaN(amount) || amount <= 0) return 0;
  return Math.floor(amount / 5);
};

export const generateWelcomeMessage = (name: string, phone: string): string => {
  return `أبشر يا ${name} والله! 🔥
سجلناك بنظام ابشر - فزعة الشمال.

الفكرة بسيطة: كل 5 دنانير بتدفعها معنا = نقطة ⭐️
• 15 نقطة = رحلة راكب مجانية 🎟️
• 25 نقطة = سيارة كاملة مجانية من اربد لعمان والعكس 🚗

👥 مكافأة الإحالة (ربح إضافي مع أصدقائك):
شارك رقم توصيلاتنا مع أصدقائك وربّحهم وربّح حالك!
عندما يتواصل معنا أي صديق للطلب، فقط يخليه يبدأ رسالته برقم هاتفك (${phone}).
وسنقوم بزيادة رصيد نقاطك فوراً عند حجز رحلته! 🎁

🔗 رابطك الخاص المباشر للاستعلام عن نقاطك واستبدال جوائزك:
https://ebshir.com/p/${phone}

اضغط على الرابط أعلاه في أي وقت لمشاهدة رصيد نقاطك وسجل رحلاتك والجوائز المتاحة للاستبدال!
خليك معنا، فزعتك مضمونة وما بنتركك!⚡`;
};

export const generateReceiptMessage = (
  name: string,
  phone: string,
  from: string,
  to: string,
  amount: number,
  points: number,
  totalPoints: number
): string => {
  let pointsToNextReward = 0;
  let nextRewardName = '';

  if (totalPoints < 15) {
    pointsToNextReward = 15 - totalPoints;
    nextRewardName = 'رحلة راكب مجانية 🎟️';
  } else if (totalPoints < 25) {
    pointsToNextReward = 25 - totalPoints;
    nextRewardName = 'سيارة كاملة مجانية 🚗';
  } else {
    pointsToNextReward = 0;
    nextRewardName = 'سيارة كاملة مجانية (أنت مؤهل الآن! 🎉)';
  }

  const conditionalRewardLine =
    totalPoints >= 15
      ? '\n🔥 هديتك جاهزة! يمكنك طلب استبدال نقاطك الآن مباشرة عبر الرابط.'
      : '';

  const rewardSection =
    totalPoints >= 25
      ? `🎁 الجوائز والمكافآت:
مبروك! رصيدك ${totalPoints} نقطة. أصبحت مؤهلاً لرحلة سيارة كاملة مجانية!${conditionalRewardLine}`
      : `🎁 الجوائز والمكافآت:
باقي لك ${pointsToNextReward} نقطة وتربح ${nextRewardName}!${conditionalRewardLine}`;

  return `أبشر يا ${name} توصيلتك تسجلت بنجاح! ✅
الرحلة: ${from} ⬅️ ${to}
القيمة: ${amount} دينار (+${points} نقاط جديدة)
رصيدك الكلي الحالي: ${totalPoints} نقطة ⭐️

${rewardSection}

👥 مكافأة الإحالة (اكسب نقاط مجانية):
دعوة أصدقائك بتركبهم مجاناً وتربحك! خليهم يرسلوا رسالتهم للطلب تبدأ برقم هاتفك (${phone}) وسنضيف لك نقاط إحالة مجانية فوراً! 🎁

🔗 رابطك المخصص لمتابعة نقاطك ومشاهدة الجوائز واستبدالها:
https://ebshir.com/p/${phone}`;
};

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: 'cust-qusay',
    name: 'قصي البدور',
    phone: '0786665090',
    totalSpent: 100,
    points: 20,
    totalTrips: 5,
    createdAt: new Date().toISOString(),
    lastTrip: 'اليوم، 10:00 ص',
    trips: [
      {
        id: 'trip-q1',
        amount: 20,
        points: 4,
        from: 'اربد',
        to: 'عمان',
        timestamp: 'اليوم، 10:00 ص'
      },
      {
        id: 'trip-q2',
        amount: 20,
        points: 4,
        from: 'عمان',
        to: 'اربد',
        timestamp: 'أمس، 05:00 م'
      },
      {
        id: 'trip-q3',
        amount: 20,
        points: 4,
        from: 'اربد',
        to: 'عمان',
        timestamp: 'قبل يومين'
      },
      {
        id: 'trip-q4',
        amount: 20,
        points: 4,
        from: 'عمان',
        to: 'اربد',
        timestamp: 'قبل 3 أيام'
      },
      {
        id: 'trip-q5',
        amount: 20,
        points: 4,
        from: 'اربد',
        to: 'عمان',
        timestamp: 'قبل 5 أيام'
      }
    ]
  }
];
