import type { CountryId, PaymentMethod } from '@/schemas';

/**
 * Default destination accounts for payment channels.
 */
export const DEFAULT_PAY_ACCOUNTS: Record<string, string> = {
  jaib: '774060647',
  onecash: '774060647',
  floosak: '774060647',
  jawali: '774060647',
  kuraimi: '3001234567',
  qutaibi: '202145890',
  rajhi: 'SA4480000452000012345678',
  alinma: 'SA03050000682000098765432',
  binance: '284910385',
  binanceUsdt: 'TXv8m4Kp9zW2e7Qb1Y3u5Rt6N8mJkLpQxZ',
};

export interface CountryTabOption {
  id: CountryId;
  label: string;
  code: string;
  sub: string;
  directSub: string;
}

export const COUNTRY_TABS: CountryTabOption[] = [
  { id: 'ye', label: 'اليمن', code: 'YE', sub: '4 محافظ + بنكان', directSub: '6 وسائل' },
  { id: 'sa', label: 'السعودية والخليج', code: 'SA / GCC', sub: 'بنكان + كروت', directSub: '4 وسائل' },
  { id: 'iq', label: 'العراق', code: 'IQ', sub: 'كروت آسيا سيل', directSub: 'آسيا سيل' },
  { id: 'global', label: 'باقي الدول', code: 'INTL', sub: 'Binance USDT', directSub: 'Binance' },
];

/**
 * Complete 12-method regional payment configuration.
 * All image paths use clean kebab-case filenames without spaces.
 */
export const PAYMENT_METHODS: Record<string, PaymentMethod> = {
  jaib: {
    id: 'jaib',
    country: 'ye',
    category: 'wallets',
    categoryTitle: 'المحافظ اليمنية',
    name: 'محفظة جيب (Jaib)',
    image: '/images/payments/jaib-wallet.png',
    iconText: 'جيب',
    isCard: false,
    accountLabel: 'رقم المحفظة / الحساب المعتمد:',
    accountKey: 'jaib',
    defaultAccountNumber: '774060647',
    accountName: 'منصة رصيد المعتمدة',
    currency: 'YER',
    currencyName: 'ريال يمني (ر.ي)',
    minAmount: 500,
    defaultAmounts: [10000, 25000, 50000, 100000],
    placeholderTxn: 'رقم الحوالة أو الإشعار (مثال: 8923410)',
    txnHint: 'انسخ رقم العملية من إيصال التحويل داخل تطبيق جيب لإتمام المطابقة الفورية.',
    instructions:
      'افتح تطبيق محفظة جيب، اختر تحويل إلى محفظة أخرى، وأدخل رقم المحفظة أعلاه. بعد التحويل انتقل للخطوة التالية لإدخال المبلغ ومعرّف العملية.',
  },
  onecash: {
    id: 'onecash',
    country: 'ye',
    category: 'wallets',
    categoryTitle: 'المحافظ اليمنية',
    name: 'محفظة ون كاش (One Cash)',
    image: '/images/payments/onecash-wallet.png',
    iconText: 'ون كاش',
    isCard: false,
    accountLabel: 'رقم المحفظة / رمز التاجر (84920):',
    accountKey: 'onecash',
    defaultAccountNumber: '774060647',
    accountName: 'منصة رصيد المعتمدة',
    currency: 'YER',
    currencyName: 'ريال يمني (ر.ي)',
    minAmount: 500,
    defaultAmounts: [10000, 25000, 50000, 100000],
    placeholderTxn: 'رقم إشعار عملية ون كاش المرجعي',
    txnHint: 'أدخل الرقم المرجعي الظاهر في رسالة تأكيد ون كاش.',
    instructions:
      'عبر تطبيق ون كاش (One Cash)، حوّل إلى رقم المحفظة أعلاه (أو رمز التاجر: 84920)، ثم انتقل للخطوة التالية لإدخال المبلغ ومعرّف العملية.',
  },
  floosak: {
    id: 'floosak',
    country: 'ye',
    category: 'wallets',
    categoryTitle: 'المحافظ اليمنية',
    name: 'محفظة فلوسك (Floosak)',
    image: '/images/payments/floosak-wallet.png',
    iconText: 'فلوسك',
    isCard: false,
    accountLabel: 'رقم محفظة فلوسك:',
    accountKey: 'floosak',
    defaultAccountNumber: '774060647',
    accountName: 'منصة رصيد المعتمدة',
    currency: 'YER',
    currencyName: 'ريال يمني (ر.ي)',
    minAmount: 500,
    defaultAmounts: [10000, 25000, 50000, 100000],
    placeholderTxn: 'رقم السند أو معرّف التحويل من فلوسك',
    txnHint: 'انسخ رقم السند من رسالة التأكيد الصادرة عن فلوسك.',
    instructions:
      'من تطبيق فلوسك (بنك اليمن والكويت)، حوّل إلى رقم المحفظة أعلاه، ثم انتقل للخطوة التالية لمطابقة الإيداع مباشرة.',
  },
  jawali: {
    id: 'jawali',
    country: 'ye',
    category: 'wallets',
    categoryTitle: 'المحافظ اليمنية',
    name: 'محفظة جوالي (Jawali)',
    image: '/images/payments/jawali-wallet.png',
    iconText: 'جوالي',
    isCard: false,
    accountLabel: 'رقم محفظة جوالي:',
    accountKey: 'jawali',
    defaultAccountNumber: '774060647',
    accountName: 'منصة رصيد المعتمدة',
    currency: 'YER',
    currencyName: 'ريال يمني (ر.ي)',
    minAmount: 500,
    defaultAmounts: [10000, 25000, 50000, 100000],
    placeholderTxn: 'رقم عملية جوالي من إشعار الـ SMS',
    txnHint: 'أدخل رقم المرجع الظاهر في رسالة جوالي بعد إتمام التحويل.',
    instructions:
      'عبر تطبيق جوالي أو عبر الرسائل النصية، أرسل الحوالة إلى رقم المحفظة أعلاه، ثم انتقل للخطوة التالية لتأكيد الإيداع التلقائي.',
  },
  kuraimi: {
    id: 'kuraimi',
    country: 'ye',
    category: 'banks',
    categoryTitle: 'الحسابات البنكية اليمنية',
    name: 'مصرف الكريمي (Kuraimi)',
    image: '/images/payments/kuraimi-bank.png',
    iconText: 'الكريمي',
    isCard: false,
    accountLabel: 'رقم الحساب المميز (إيداع مميز):',
    accountKey: 'kuraimi',
    defaultAccountNumber: '3001234567',
    accountName: 'منصة رصيد للخدمات الرقمية',
    currency: 'YER',
    currencyName: 'ريال يمني (ر.ي)',
    minAmount: 1000,
    defaultAmounts: [15000, 30000, 75000, 150000],
    placeholderTxn: 'رقم إشعار إيداع الكريمي أو رقم السند',
    txnHint: 'انسخ رقم السند أو الرقم المرجعي من تطبيق كريمي جوال.',
    instructions:
      'عبر تطبيق كريمي جوال أو أي نقطة لمصرف الكريمي، قم بالإيداع في رقم الحساب المميز أعلاه، ثم انتقل للخطوة التالية لإدخال المبلغ ورقم السند.',
  },
  qutaibi: {
    id: 'qutaibi',
    country: 'ye',
    category: 'banks',
    categoryTitle: 'الحسابات البنكية اليمنية',
    name: 'مصرف القطيبي (Al-Qutaibi)',
    image: '/images/payments/qutaibi-bank.png',
    iconText: 'القطيبي',
    isCard: false,
    accountLabel: 'رقم حساب مصرف القطيبي:',
    accountKey: 'qutaibi',
    defaultAccountNumber: '202145890',
    accountName: 'منصة رصيد والخدمات الإلكترونية',
    currency: 'YER',
    currencyName: 'ريال يمني (ر.ي)',
    minAmount: 1000,
    defaultAmounts: [15000, 30000, 75000, 150000],
    placeholderTxn: 'رقم إشعار حوالة القطيبي أو رقم العملية',
    txnHint: 'أدخل الرقم المرجعي الصادر من تطبيق القطيبي لحظات أو إيصال الفرع.',
    instructions:
      'عبر تطبيق القطيبي لحظات أو فروع مصرف القطيبي، حوّل للحساب الموضح أعلاه، ثم انتقل للخطوة التالية لإتمام المطابقة الفورية.',
  },
  rajhi: {
    id: 'rajhi',
    country: 'sa',
    category: 'banks',
    categoryTitle: 'الحسابات البنكية (السعودية ودول الخليج)',
    name: 'مصرف الراجحي (Al Rajhi)',
    image: '/images/payments/alrajhi-bank.png',
    iconText: 'الراجحي',
    isCard: false,
    accountLabel: 'رقم الآيبان IBAN:',
    accountKey: 'rajhi',
    defaultAccountNumber: 'SA4480000452000012345678',
    secondaryInfo: '452000012345678',
    accountName: 'مؤسسة رصيد للشحن الرقمي',
    currency: 'SAR',
    currencyName: 'ريال سعودي (ر.س)',
    minAmount: 5,
    defaultAmounts: [50, 100, 200, 500],
    placeholderTxn: 'الرقم المرجعي للتحويل في الراجحي (Ref ID)',
    txnHint: 'تجد الرقم المرجعي في تفاصيل الحوالة داخل تطبيق مصرف الراجحي.',
    instructions:
      'عبر تطبيق الراجحي أو التحويل السريع، حوّل المبلغ إلى الآيبان أعلاه، ثم انتقل للخطوة التالية لإدخال المبلغ المودع والرقم المرجعي.',
  },
  alinma: {
    id: 'alinma',
    country: 'sa',
    category: 'banks',
    categoryTitle: 'الحسابات البنكية (السعودية ودول الخليج)',
    name: 'بنك الإنماء (Alinma Bank)',
    image: '/images/payments/alinma-bank.png',
    iconText: 'الإنماء',
    isCard: false,
    accountLabel: 'رقم الآيبان IBAN:',
    accountKey: 'alinma',
    defaultAccountNumber: 'SA03050000682000098765432',
    secondaryInfo: '682000098765432',
    accountName: 'مؤسسة رصيد للشحن الرقمي',
    currency: 'SAR',
    currencyName: 'ريال سعودي (ر.س)',
    minAmount: 5,
    defaultAmounts: [50, 100, 200, 500],
    placeholderTxn: 'الرقم المرجعي لعملية التحويل في الإنماء',
    txnHint: 'انسخ الرقم المرجعي من إيصال التحويل في تطبيق الإنماء.',
    instructions:
      'عبر تطبيق الإنماء أو التحويل الفوري، حوّل المبلغ للحساب أعلاه، ثم انتقل للخطوة التالية لإدخال المبلغ والرقم المرجعي.',
  },
  sawa: {
    id: 'sawa',
    country: 'sa',
    category: 'cards',
    categoryTitle: 'كروت الشحن (السعودية والخليج)',
    name: 'كروت سوا (STC Sawa)',
    image: '/images/payments/stc-sawa.png',
    iconText: 'سوا',
    isCard: true,
    accountLabel: 'طريقة الشحن:',
    accountKey: 'sawa',
    defaultAccountNumber: 'شحن مباشر عبر كود بطاقة سوا (PIN Code)',
    accountName: 'نظام مطابقة كروت STC سوا لمنصة رصيد',
    currency: 'SAR',
    currencyName: 'ريال سعودي (ر.س)',
    minAmount: 10,
    defaultAmounts: [20, 50, 100, 200],
    placeholderTxn: 'رقم كود بطاقة سوا (14 إلى 16 رقماً)',
    txnHint: 'أدخل أرقام بطاقة شحن سوا بدون مسافات أو شرطات (14 إلى 16 رقماً).',
    instructions:
      'جهّز بطاقة شحن سوا ثم انتقل للخطوة التالية لإدخال فئة الكرت في حقل المبلغ ورقم الشحن السري في حقل معرّف العملية.',
  },
  mobily: {
    id: 'mobily',
    country: 'sa',
    category: 'cards',
    categoryTitle: 'كروت الشحن (السعودية والخليج)',
    name: 'كروت موبايلي (Mobily)',
    image: '/images/payments/mobily-cards.png',
    iconText: 'موبايلي',
    isCard: true,
    accountLabel: 'طريقة الشحن:',
    accountKey: 'mobily',
    defaultAccountNumber: 'شحن مباشر عبر كود بطاقة موبايلي',
    accountName: 'نظام مطابقة كروت موبايلي لمنصة رصيد',
    currency: 'SAR',
    currencyName: 'ريال سعودي (ر.س)',
    minAmount: 10,
    defaultAmounts: [20, 50, 100, 200],
    placeholderTxn: 'رقم كود بطاقة موبايلي (15 رقماً)',
    txnHint: 'أدخل أرقام بطاقة شحن موبايلي بدقة (14 إلى 16 رقماً).',
    instructions:
      'جهّز بطاقة شحن موبايلي ثم انتقل للخطوة التالية لإدخال قيمة الكرت والكود السري لإيداع الرصيد فوراً.',
  },
  asiacell: {
    id: 'asiacell',
    country: 'iq',
    category: 'cards',
    categoryTitle: 'كروت شحن العراق',
    name: 'كروت آسيا سيل (Asiacell)',
    image: '/images/payments/Asiacell.png',
    iconText: 'آسيا سيل',
    isCard: true,
    accountLabel: 'طريقة الشحن:',
    accountKey: 'asiacell',
    defaultAccountNumber: 'إيداع فوري عبر قسائم وكروت آسيا سيل',
    accountName: 'نظام الشحن بالدينار العراقي لمنصة رصيد',
    currency: 'IQD',
    currencyName: 'دينار عراقي (د.ع)',
    minAmount: 1000,
    defaultAmounts: [5000, 10000, 25000, 50000],
    placeholderTxn: 'رقم كود كرت آسيا سيل (14 إلى 16 رقماً)',
    txnHint: 'أدخل أرقام كرت آسيا سيل بدقة ليتم احتساب المعادل وإيداعه مباشرة.',
    instructions:
      'جهّز كرت آسيا سيل ثم انتقل للخطوة التالية لإدخال فئة الكرت بالدينار العراقي ورقم الكرت ليتم احتساب المعادل وإيداعه فوراً.',
  },
  binance: {
    id: 'binance',
    country: 'global',
    category: 'crypto',
    categoryTitle: 'الدفع الدولي والعملات الرقمية (بايننس)',
    name: 'بايننس (Binance Pay / USDT)',
    image: '/images/payments/Binance.png',
    iconText: 'Binance',
    isCard: false,
    accountLabel: 'Binance Pay ID:',
    accountKey: 'binance',
    defaultAccountNumber: '284910385',
    secondaryAccountKey: 'binanceUsdt',
    secondaryInfo: 'TXv8m4Kp9zW2e7Qb1Y3u5Rt6N8mJkLpQxZ',
    accountName: 'Raseed_Official (Binance Pay)',
    currency: 'USD',
    currencyName: 'دولار رقمي (USDT)',
    minAmount: 1,
    defaultAmounts: [10, 25, 50, 100],
    placeholderTxn: 'معرّف المعاملة (Order ID أو TxID)',
    txnHint: 'انسخ Binance Pay Order ID أو TxID من سجل التحويلات في تطبيق Binance.',
    instructions:
      'افتح تطبيق Binance واختر Binance Pay أو تحويل USDT (TRC-20) إلى العنوان الموضح أعلاه، ثم انتقل للخطوة التالية لإدخال المبلغ ومعرّف العملية.',
  },
};

export const PAY_LABELS: Record<string, string> = {
  wallet: 'رصيد المحفظة الإلكترونية',
  jaib: 'محفظة جيب (Jaib) - اليمن',
  onecash: 'محفظة ون كاش (One Cash) - اليمن',
  floosak: 'محفظة فلوسك (Floosak) - اليمن',
  jawali: 'محفظة جوالي (Jawali) - اليمن',
  kuraimi: 'مصرف الكريمي (إيداع مميز) - اليمن',
  qutaibi: 'مصرف القطيبي - اليمن',
  rajhi: 'مصرف الراجحي - السعودية',
  alinma: 'بنك الإنماء - السعودية',
  sawa: 'كروت سوا (STC) - السعودية',
  mobily: 'كروت موبايلي - السعودية',
  asiacell: 'كروت آسيا سيل - العراق',
  binance: 'Binance Pay (USDT) - عالمي',
};

export const PAYMENT_LIST: PaymentMethod[] = Object.values(PAYMENT_METHODS);

/**
 * Filter payment methods by country.
 */
export function getMethodsByCountry(countryId: CountryId): PaymentMethod[] {
  return PAYMENT_LIST.filter((m) => m.country === countryId);
}

/**
 * Resolve effective account number for a payment method given admin overrides.
 */
export function getMethodAccountNumber(
  method: PaymentMethod,
  accounts: Record<string, string> = DEFAULT_PAY_ACCOUNTS
): string {
  if (method.isCard) return method.defaultAccountNumber;
  return accounts[method.accountKey] || method.defaultAccountNumber;
}

/**
 * Resolve optional secondary account info (e.g., Binance TRC-20 address or Saudi short account).
 */
export function getMethodSecondaryInfo(
  method: PaymentMethod,
  accounts: Record<string, string> = DEFAULT_PAY_ACCOUNTS
): string | undefined {
  if (method.secondaryAccountKey) {
    return accounts[method.secondaryAccountKey] || method.secondaryInfo;
  }
  return method.secondaryInfo;
}

export interface PaymentShowcaseRegion {
  id: CountryId;
  flag: string;
  name: string;
  meta: string;
  items: Array<{ name: string; title: string; image: string }>;
}

/**
 * Payment region cards for the storefront showcase.
 */
export const PAYMENT_SHOWCASE_REGIONS: PaymentShowcaseRegion[] = [
  {
    id: 'ye',
    flag: '🇾🇪',
    name: 'الجمهورية اليمنية',
    meta: '6 وسائل • محافظ إلكترونية وبنوك (YER / USD)',
    items: [
      { name: 'جيب', title: 'محفظة جيب', image: '/images/payments/jaib-wallet.png' },
      { name: 'ون كاش', title: 'محفظة ون كاش', image: '/images/payments/onecash-wallet.png' },
      { name: 'فلوسك', title: 'محفظة فلوسك', image: '/images/payments/floosak-wallet.png' },
      { name: 'جوالي', title: 'محفظة جوالي', image: '/images/payments/jawali-wallet.png' },
      { name: 'الكريمي', title: 'مصرف الكريمي', image: '/images/payments/kuraimi-bank.png' },
      { name: 'القطيبي', title: 'مصرف القطيبي', image: '/images/payments/qutaibi-bank.png' },
    ],
  },
  {
    id: 'sa',
    flag: '🇸🇦',
    name: 'المملكة العربية السعودية ودول الخليج',
    meta: '4 وسائل • بنوك كبرى وكروت شحن فورية (SAR)',
    items: [
      { name: 'الراجحي', title: 'مصرف الراجحي', image: '/images/payments/alrajhi-bank.png' },
      { name: 'الإنماء', title: 'بنك الإنماء', image: '/images/payments/alinma-bank.png' },
      { name: 'سوا STC', title: 'كروت سوا STC', image: '/images/payments/stc-sawa.png' },
      { name: 'موبايلي', title: 'كروت موبايلي', image: '/images/payments/mobily-cards.png' },
    ],
  },
  {
    id: 'iq',
    flag: '🇮🇶',
    name: 'جمهورية العراق',
    meta: 'شحن فوري عبر كروت Asiacell (IQD)',
    items: [
      { name: 'كروت آسيا سيل', title: 'كروت آسيا سيل', image: '/images/payments/Asiacell.png' },
    ],
  },
  {
    id: 'global',
    flag: '🌐',
    name: 'الدول العربية وباقي العالم',
    meta: 'تحويل فوري بدون عمولة عبر Binance (USDT)',
    items: [
      { name: 'Binance Pay (USDT)', title: 'بايننس Binance Pay', image: '/images/payments/Binance.png' },
    ],
  },
];
