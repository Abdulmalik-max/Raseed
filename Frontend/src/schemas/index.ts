import { z } from 'zod';

export type ProductCategory =
  | 'games'
  | 'cards'
  | 'services'
  | 'entertainment'
  | 'chat'
  | 'pc';

export type ProductInputType = 'playerId' | 'username' | 'email' | 'phone' | 'none';

export interface Package {
  id: string;
  name: string;
  priceSAR: number;
  originalPriceSAR?: number;
  badge?: string;
  description?: string;
  popular?: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  nameEn: string;
  category: ProductCategory;
  categoryLabel: string;
  image: string;
  priceSAR: number;
  isNew?: boolean;
  popular?: boolean;
  hasCode?: boolean;
  packages: Package[];
  inputType: ProductInputType;
  inputLabel: string;
  inputPlaceholder: string;
}

export type OrderStatus = 'completed' | 'pending' | 'rejected';

export interface Order {
  orderNum: string;
  appName: string;
  pkgName: string;
  playerId: string;
  payMethod: string;
  amountDisplay: string;
  amountSAR?: number;
  status?: OrderStatus;
  serialCode?: string;
  date: string;
  createdAt?: string;
  contact?: string;
}

export type CountryId = 'ye' | 'sa' | 'iq' | 'global';

export type PaymentCategory = 'wallets' | 'banks' | 'cards' | 'crypto';

export type DisplayCurrency = 'SAR' | 'YER' | 'USD';

export type PaymentCurrency = DisplayCurrency | 'IQD';

export interface ExchangeRates {
  SAR: number;
  YER: number;
  USD: number;
}

export interface PaymentMethod {
  id: string;
  country: CountryId;
  category: PaymentCategory;
  categoryTitle: string;
  name: string;
  image: string;
  iconText: string;
  isCard: boolean;
  accountLabel: string;
  accountKey: string;
  defaultAccountNumber: string;
  secondaryAccountKey?: string;
  secondaryInfo?: string;
  accountName: string;
  currency: PaymentCurrency;
  currencyName: string;
  minAmount: number;
  defaultAmounts: number[];
  placeholderTxn: string;
  txnHint: string;
  instructions: string;
}

export interface WalletLedgerEntry {
  type: 'in' | 'out';
  orderNum: string;
  method: string;
  details: string;
  target: string;
  localAmount: string;
  sarAmount: number;
  balanceAfter: number | null;
  date: string;
}

export type UserRole = 'user' | 'merchant';

export interface AuthUser {
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  loggedInAt: string;
}

export interface SavedPlayerId {
  id: string;
  game: string;
  playerId: string;
  label?: string;
}

export interface UserProfile {
  name: string;
  phone?: string;
  email?: string;
  currency: DisplayCurrency;
}

export interface MerchantQueueItem {
  id: string;
  appName: string;
  pkgName: string;
  playerId: string;
  retailSar: number;
  wholesaleSar: number;
  profitSar: number;
}

export const PackageSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  priceSAR: z.number().positive(),
  originalPriceSAR: z.number().positive().optional(),
  badge: z.string().optional(),
  description: z.string().optional(),
  popular: z.boolean().optional(),
});

export const ProductSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  nameEn: z.string().min(1),
  category: z.enum(['games', 'cards', 'services', 'entertainment', 'chat', 'pc']),
  categoryLabel: z.string().min(1),
  image: z.string().min(1),
  priceSAR: z.number().positive(),
  isNew: z.boolean().optional(),
  popular: z.boolean().optional(),
  hasCode: z.boolean().optional(),
  packages: z.array(PackageSchema).min(1),
  inputType: z.enum(['playerId', 'username', 'email', 'phone', 'none']),
  inputLabel: z.string().min(1),
  inputPlaceholder: z.string().min(1),
});

export const LoginSchema = z.object({
  email: z.string().trim().min(1, 'الرجاء إدخال البريد الإلكتروني أو رقم الهاتف.'),
  password: z
    .string()
    .min(1, 'الرجاء إدخال كلمة المرور.')
    .min(6, 'كلمة المرور يجب أن تكون 6 أحرف أو أرقام على الأقل.'),
  rememberMe: z.boolean().optional(),
});

export type LoginFormValues = z.infer<typeof LoginSchema>;

export const SignupSchema = z
  .object({
    role: z.enum(['user', 'merchant']).default('user'),
    firstName: z.string().trim().min(2, 'أدخل الاسم الأول (حرفان على الأقل).'),
    lastName: z.string().trim().min(2, 'أدخل الاسم الأخير (حرفان على الأقل).'),
    email: z.string().trim().email('أدخل بريداً إلكترونياً صحيحاً.'),
    phonePrefix: z.string().default('+967'),
    phone: z
      .string()
      .trim()
      .regex(/^[0-9+\-\s]{7,15}$/, 'أدخل رقم هاتف صحيحاً لتلقي الإشعارات.'),
    password: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل.'),
    passwordConfirm: z.string(),
    agreeTerms: z.literal(true, {
      error: 'يرجى الموافقة على شروط الخدمة وسياسة الضمان للمتابعة.',
    }),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: 'كلمتا المرور غير متطابقتين.',
    path: ['passwordConfirm'],
  });

export type SignupFormInput = z.input<typeof SignupSchema>;
export type SignupFormValues = z.infer<typeof SignupSchema>;

export const SupportTicketSchema = z.object({
  name: z.string().trim().min(2, 'يرجى إدخال الاسم الكامل.'),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s]{7,15}$/, 'يرجى إدخال رقم هاتف أو واتساب صحيح.'),
  orderNum: z.string().trim().optional(),
  subject: z.enum(['topup', 'deposit', 'delay', 'other']),
  message: z.string().trim().min(8, 'يرجى كتابة تفاصيل الرسالة (8 أحرف على الأقل).'),
});

export type SupportTicketFormValues = z.infer<typeof SupportTicketSchema>;

export const SavedIdSchema = z.object({
  game: z.string().min(1),
  playerId: z.string().trim().min(2, 'يرجى إدخال معرّف اللاعب أو اسم المستخدم.'),
  label: z.string().trim().optional(),
});

export type SavedIdFormValues = z.infer<typeof SavedIdSchema>;

export const ProfileSettingsSchema = z.object({
  name: z.string().trim().min(2, 'الاسم المعروض يجب أن يكون حرفين على الأقل.'),
  phone: z.string().trim().optional(),
  email: z
    .string()
    .trim()
    .refine((v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), 'صيغة البريد الإلكتروني غير صحيحة.')
    .optional(),
  currency: z.enum(['SAR', 'YER', 'USD']),
});

export type ProfileSettingsFormValues = z.infer<typeof ProfileSettingsSchema>;

export const AdminSettingsSchema = z.object({
  storeName: z.string().trim().min(2, 'اسم المتجر مطلوب.'),
  whatsapp: z.string().trim().regex(/^\d{7,15}$/, 'رقم الواتساب يجب أن يحتوي أرقاماً فقط بدون +.'),
  rateSar: z.coerce.number().positive('سعر الصرف يجب أن يكون أكبر من 0.'),
  rateUsd: z.coerce.number().positive('سعر الصرف يجب أن يكون أكبر من 0.'),
  merchantDiscount: z.coerce.number().min(0).max(40, 'الحد الأقصى للخصم 40%.'),
  newPin: z
    .string()
    .trim()
    .refine((v) => !v || v.length >= 4, 'الرمز الجديد يجب أن يكون 4 أرقام على الأقل.')
    .optional(),
});

export type AdminSettingsFormInput = z.input<typeof AdminSettingsSchema>;
export type AdminSettingsFormValues = z.infer<typeof AdminSettingsSchema>;
