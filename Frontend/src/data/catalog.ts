import type { Package, Product, ProductCategory } from '@/schemas';

export interface CatalogCategoryMeta {
  id: ProductCategory | 'all' | 'new';
  label: string;
  sectionTitle?: string;
}

export interface CatalogSection {
  cat: ProductCategory;
  label: string;
  items: Product[];
}

interface RawPackageEntry {
  name: string;
  price: number;
  badge?: string;
}

interface RawCatalogItem {
  name: string;
  image: string;
  price: number;
  isNew?: boolean;
  popular?: boolean;
  hasCode?: boolean;
}

interface RawCatalogSection {
  cat: ProductCategory;
  label: string;
  items: RawCatalogItem[];
}

/**
 * Category metadata preserving exact labels and order from the original RASEED catalog.
 */
export const CATALOG_CATEGORIES: CatalogCategoryMeta[] = [
  { id: 'all', label: 'الكل' },
  { id: 'games', label: 'الألعاب', sectionTitle: 'ألعاب الفيديو والشحن الفوري' },
  { id: 'cards', label: 'بطاقات الشراء', sectionTitle: 'بطاقات الشراء والألعاب الرقمية' },
  { id: 'services', label: 'الخدمات', sectionTitle: 'الذكاء الاصطناعي والخدمات الرقمية' },
  { id: 'entertainment', label: 'الترفيه', sectionTitle: 'الترفيه واشتراكات المشاهدة' },
  { id: 'chat', label: 'المحادثة', sectionTitle: 'برامج المحادثات الصوتية واللايف' },
  { id: 'pc', label: 'الكمبيوتر', sectionTitle: 'أنظمة وبرامج الكمبيوتر' },
  { id: 'new', label: 'حديثاً' },
];

/**
 * Tailored packages for all 72 products.
 */
const PACKAGE_MAP: Record<string, RawPackageEntry[]> = {
  'PUBG Mobile': [
    { name: '60 UC شدة', price: 19.99, badge: 'أساسي' },
    { name: '325 UC + 25 مجاناً', price: 49.99, badge: 'عرض خاص' },
    { name: '660 UC شدة (رويال باس)', price: 89.99, badge: 'الأكثر طلباً' },
    { name: '1800 UC شدة', price: 189.99 },
    { name: '3850 UC شدة', price: 379.99 },
    { name: '8100 UC شدة فخمة', price: 749.99 },
  ],
  'Free Fire': [
    { name: '100 جوهرة + 10 بونص', price: 9.99 },
    { name: '310 جوهرة + 31 بونص', price: 24.99, badge: 'شائع' },
    { name: '520 جوهرة + 52 بونص', price: 39.99, badge: 'الأكثر طلباً' },
    { name: '1060 جوهرة', price: 79.99 },
    { name: '2180 جوهرة', price: 159.99, badge: 'بونص إضافي' },
  ],
  'Call of Duty Mobile': [
    { name: '80 CP نقطة كود', price: 14.99 },
    { name: '420 CP نقطة كود', price: 49.99, badge: 'شائع' },
    { name: '880 CP بتل باس', price: 89.99, badge: 'الأفضل' },
    { name: '2400 CP نقطة كود', price: 199.99 },
    { name: '5000 CP حزمة النخبة', price: 389.99 },
  ],
  'Fortnite V-Bucks': [
    { name: '1,000 V-Bucks فيبوكس', price: 39.99, badge: 'شائع' },
    { name: '2,800 V-Bucks بتل باس', price: 99.99, badge: 'الأكثر طلباً' },
    { name: '5,000 V-Bucks فيبوكس', price: 169.99 },
    { name: '13,500 V-Bucks باقة كبرى', price: 399.99 },
  ],
  'eFootball PES': [
    { name: '130 كوينز eFootball', price: 18.0 },
    { name: '550 كوينز eFootball', price: 54.0, badge: 'شائع' },
    { name: '1,050 كوينز باقة اللاعبين', price: 98.0, badge: 'الأكثر مبيعاً' },
    { name: '2,130 كوينز كبار الشخصيات', price: 189.0 },
  ],
  'Roblox Robux': [
    { name: '400 Robux روبوكس', price: 24.99 },
    { name: '800 Robux روبوكس', price: 49.99, badge: 'شائع' },
    { name: '1,700 Robux روبوكس', price: 99.99, badge: 'قيمة ممتازة' },
    { name: '4,500 Robux روبوكس', price: 229.99 },
    { name: '10,000 Robux حزمة المحترفين', price: 489.99 },
  ],
  'Yalla Ludo': [
    { name: '120 ماسة + 10K ذهب', price: 12.99 },
    { name: '650 ماسة + 50K ذهب', price: 49.99, badge: 'شائع' },
    { name: '1,350 ماسة لودو', price: 99.99, badge: 'الأكثر طلباً' },
    { name: '3,400 ماسة VIP', price: 229.99 },
  ],
  Jawaker: [
    { name: '10,000 توكنز جواكر', price: 19.99 },
    { name: '35,000 توكنز جواكر', price: 49.99, badge: 'شائع' },
    { name: '100,000 توكنز + باشا VIP', price: 119.99, badge: 'الأكثر طلباً' },
    { name: '250,000 توكنز النخبة', price: 249.99 },
  ],
  'Brawl Stars': [
    { name: '30 جوهرة برول ستارز', price: 15.0 },
    { name: '80 جوهرة برول ستارز', price: 29.99, badge: 'شائع' },
    { name: '170 جوهرة برول باس', price: 59.99, badge: 'الأكثر مبيعاً' },
    { name: '360 جوهرة برول ستارز', price: 119.99 },
  ],
  'Clash of Clans': [
    { name: '500 جوهرة كلاش', price: 24.99 },
    { name: '1,200 جوهرة + تذكرة ذهبية', price: 49.99, badge: 'الأكثر طلباً' },
    { name: '2,500 جوهرة كلاش', price: 99.99 },
    { name: '6,500 جوهرة كلاش', price: 229.99 },
  ],
  'Clash Royale': [
    { name: '500 جوهرة كلاش رويال', price: 24.99 },
    { name: 'رويال باس Diamond Pass', price: 49.99, badge: 'الأكثر مبيعاً' },
    { name: '2,500 جوهرة كلاش رويال', price: 99.99 },
  ],
  'Mobile Legends': [
    { name: '86 ماسة + 8 بونص', price: 14.99 },
    { name: '257 ماسة + 27 بونص', price: 34.99, badge: 'شائع' },
    { name: '706 ماسة بطاقة عضوية', price: 84.99, badge: 'الأكثر طلباً' },
    { name: '2,195 ماسة أساطير', price: 229.99 },
  ],
  'Genshin Impact': [
    { name: '300 + 30 كريستال التكوين', price: 26.0 },
    { name: 'بركة القمر الكامل (30 يوم)', price: 32.0, badge: 'الأكثر مبيعاً' },
    { name: '980 + 110 كريستال التكوين', price: 79.0 },
    { name: '1,980 + 260 كريستال التكوين', price: 155.0 },
  ],
  Minecraft: [
    { name: '1,720 Minecoins كوينز', price: 39.99, badge: 'شائع' },
    { name: '3,500 Minecoins كوينز', price: 74.99, badge: 'الأكثر طلباً' },
    { name: 'حساب ترخيص كامل أصلي Java/Bedrock', price: 119.99 },
  ],
  'Delta Force': [
    { name: '600 عملة تكتيكية', price: 34.99 },
    { name: '1,300 عملة معركة الموسم', price: 69.99, badge: 'الأكثر طلباً' },
    { name: '3,200 عملة تكتيكية', price: 159.99 },
  ],
  'Arena Breakout': [
    { name: '60 Bond سندات أرينا', price: 12.0 },
    { name: '310 Bond سندات + بونص', price: 29.99, badge: 'شائع' },
    { name: '650 Bond حزمة الإمداد المتقدمة', price: 58.0, badge: 'الأكثر طلباً' },
    { name: '1,400 Bond حزمة كبار المقاتلين', price: 119.0 },
  ],
  'Blood Strike': [
    { name: '100 Gold ذهب اللعبة', price: 11.99 },
    { name: '300 Gold + بونص', price: 22.99, badge: 'شائع' },
    { name: 'Strike Pass بتل باس الموسم', price: 44.99, badge: 'الأكثر مبيعاً' },
    { name: '1,000 Gold ذهب اللعبة', price: 89.99 },
  ],
  'Farlight 84': [
    { name: '60 Diamonds ماسات', price: 12.0 },
    { name: '330 Diamonds + بونص', price: 26.99, badge: 'شائع' },
    { name: 'Battle Pass بطاقة معركة الموسم', price: 48.0, badge: 'الأكثر طلباً' },
    { name: '1,050 Diamonds ماسات', price: 92.0 },
  ],
  'Apex Legends': [
    { name: '1,000 Apex Coins كوينز', price: 44.99, badge: 'شائع' },
    { name: '2,150 Apex Coins كوينز', price: 89.99, badge: 'الأكثر طلباً' },
    { name: '4,350 Apex Coins كوينز', price: 169.99 },
  ],
  'Honor of Kings': [
    { name: '80 Tokens توكنز', price: 12.99 },
    { name: '240 + 20 Tokens توكنز', price: 29.99, badge: 'شائع' },
    { name: '800 + 80 Tokens بطاقة بطل', price: 79.99, badge: 'الأكثر مبيعاً' },
    { name: '2,400 Tokens توكنز النخبة', price: 219.99 },
  ],
  'Whiteout Survival': [
    { name: 'حزمة البداية (500 جوهرة + موارد)', price: 18.0 },
    { name: 'حزمة البقاء الأسبوعية المتميزة', price: 38.0, badge: 'الأكثر طلباً' },
    { name: 'حزمة الناجين المحترفين الشهرية', price: 95.0 },
    { name: 'حزمة التحصين الشامل 5,000 جوهرة', price: 189.0 },
  ],
  'Last War: Survival': [
    { name: 'حزمة الموارد السريعة', price: 16.0 },
    { name: 'حزمة القتال الأسبوعية المتطورة', price: 32.5, badge: 'شائع' },
    { name: 'اشتراك تصريح المعركة الشهري', price: 79.0, badge: 'الأكثر طلباً' },
    { name: 'حزمة القائد العام المتميزة', price: 175.0 },
  ],
  'Revenge of the Sultans': [
    { name: '500 ذهب السلطان + حزمة تسريع', price: 19.0 },
    { name: '1,200 ذهب السلطان + درع الحماية', price: 42.0, badge: 'شائع' },
    { name: '3,000 ذهب + باقة الممالك الأسطورية', price: 99.0, badge: 'الأكثر طلباً' },
    { name: '8,000 ذهب كبار الأمراء', price: 249.0 },
  ],
  '8 Ball Pool': [
    { name: '15 كاش + 250K كوينز', price: 15.99 },
    { name: '50 كاش + 1M كوينز + عصا أسطورية', price: 39.99, badge: 'الأكثر طلباً' },
    { name: '120 كاش + 5M كوينز', price: 84.99 },
    { name: 'Pool Pass تذكرة الموسم الفاخرة', price: 34.99 },
  ],
  TopTop: [
    { name: '120,000 كوينز توب توب', price: 15.0 },
    { name: '450,000 كوينز + ماسات', price: 24.99, badge: 'شائع' },
    { name: '1,200,000 كوينز توب توب', price: 59.99, badge: 'الأكثر مبيعاً' },
    { name: 'بطاقة عضوية VIP سنوية', price: 119.99 },
  ],
  'Lords Mobile': [
    { name: 'حزمة الماس المبتدئ (500 جوهرة)', price: 15.0 },
    { name: 'حزمة الموارد والعتاد الملكي', price: 29.99, badge: 'شائع' },
    { name: 'حزمة الأبطال الشاملة (2,500 جوهرة)', price: 79.99, badge: 'الأكثر طلباً' },
    { name: 'حزمة السيطرة الحربية 6,500 جوهرة', price: 189.99 },
  ],
  'Boom Beach': [
    { name: '500 ماسة بوم بيتش', price: 24.99, badge: 'شائع' },
    { name: '1,200 ماسة + عمال إضافيون', price: 49.99, badge: 'الأكثر طلباً' },
    { name: '2,500 ماسة بوم بيتش', price: 95.0 },
  ],
  'Hay Day': [
    { name: '130 ماسة هاي داي', price: 19.99 },
    { name: '275 ماسة + مواد توسعة', price: 38.0, badge: 'شائع' },
    { name: 'Farm Pass تذكرة المزرعة الموسمية', price: 29.99, badge: 'الأكثر مبيعاً' },
    { name: '570 ماسة المزرعة الكبرى', price: 74.0 },
  ],
  'King Shot': [
    { name: 'حزمة الرصاصات والعتاد الأساسي', price: 14.0 },
    { name: 'حزمة البنادق القناصة الاحترافية', price: 24.99, badge: 'شائع' },
    { name: 'حزمة VIP ملك الرماية', price: 65.0 },
  ],
  'King of Avalon': [
    { name: 'حزمة ذهب التنين المبتدئ', price: 18.0 },
    { name: 'حزمة درع الفارس الملكي', price: 34.99, badge: 'شائع' },
    { name: 'حزمة حرس التنين الأسطوري', price: 89.0 },
  ],
  'Ludo Club': [
    { name: '50 كوينز + 5 نرد ناري', price: 14.99 },
    { name: '150 كوينز + فتح جميع الطاولات', price: 29.99, badge: 'شائع' },
    { name: '500 كوينز لودو كلوب VIP', price: 69.99 },
  ],
  'Ludo World': [
    { name: 'حزمة النرد الفضي + 30K كوينز', price: 14.99 },
    { name: 'حزمة النرد الذهبي + 100K كوينز', price: 29.99, badge: 'الأكثر طلباً' },
    { name: 'عضوية كبار الشخصيات السنوية', price: 75.0 },
  ],
  'Top War Battle Game': [
    { name: 'حزمة الجواهر التكتيكية الصغرى', price: 15.0 },
    { name: 'حزمة الترقية العسكرية الأسبوعية', price: 31.0, badge: 'شائع' },
    { name: 'حزمة القائد الاستراتيجي الكبرى', price: 89.0 },
  ],
  'War Robots': [
    { name: '1,000 ذهب Gold روبوتات', price: 18.0 },
    { name: 'حزمة العمليات Operation Pass', price: 35.0, badge: 'الأكثر مبيعاً' },
    { name: '3,000 ذهب + روبوت هجومي متقدم', price: 79.0 },
  ],
  'Google Play': [
    { name: 'بطاقة 5$ دولار (كود فوري)', price: 19.99 },
    { name: 'بطاقة 10$ دولار (كود فوري)', price: 37.5, badge: 'الأكثر طلباً' },
    { name: 'بطاقة 25$ دولار (كود فوري)', price: 93.75 },
    { name: 'بطاقة 50$ دولار (كود فوري)', price: 187.5, badge: 'وفر 5%' },
    { name: 'بطاقة 100$ دولار (كود فوري)', price: 375.0 },
  ],
  'Apple Gift Card': [
    { name: 'بطاقة 5$ آبل (كود رسمي)', price: 19.99 },
    { name: 'بطاقة 10$ آبل (كود رسمي)', price: 37.5, badge: 'شائع' },
    { name: 'بطاقة 25$ آبل (كود رسمي)', price: 93.75 },
    { name: 'بطاقة 50$ آبل (كود رسمي)', price: 187.5 },
    { name: 'بطاقة 100$ آبل (كود رسمي)', price: 375.0 },
  ],
  iTunes: [
    { name: 'بطاقة 10$ آيتونز أمريكي', price: 37.5 },
    { name: 'بطاقة 15$ آيتونز أمريكي', price: 56.25, badge: 'شائع' },
    { name: 'بطاقة 25$ آيتونز أمريكي', price: 93.75 },
    { name: 'بطاقة 50$ آيتونز أمريكي', price: 187.5 },
  ],
  'PlayStation Store': [
    { name: 'بطاقة 10$ بلايستيشن سعودي/أمريكي', price: 39.99 },
    { name: 'بطاقة 20$ بلايستيشن', price: 74.99, badge: 'الأكثر مبيعاً' },
    { name: 'بطاقة 50$ بلايستيشن', price: 189.99 },
    { name: 'بطاقة 100$ بلايستيشن كبرى', price: 375.0 },
  ],
  'Xbox Game Pass': [
    { name: 'اشتراك شهر واحد Ultimate', price: 59.99, badge: 'شائع' },
    { name: 'اشتراك 3 أشهر Game Pass Ultimate', price: 169.99, badge: 'الأكثر طلباً' },
    { name: 'بطاقة 25$ متجر إكس بوكس', price: 94.0 },
  ],
  'Razer Gold': [
    { name: 'بطاقة 5$ ريزر جولد Global', price: 19.0 },
    { name: 'بطاقة 10$ ريزر جولد Global', price: 38.0, badge: 'الأكثر طلباً' },
    { name: 'بطاقة 25$ ريزر جولد Global', price: 94.5 },
    { name: 'بطاقة 50$ ريزر جولد Global', price: 188.0 },
  ],
  'Virtual Mastercard': [
    { name: 'بطاقة افتراضية مشحونة 10$', price: 42.0 },
    { name: 'بطاقة افتراضية مشحونة 25$', price: 99.0, badge: 'شائع' },
    { name: 'بطاقة افتراضية مشحونة 50$', price: 198.0, badge: 'الأكثر مبيعاً' },
    { name: 'بطاقة افتراضية مشحونة 100$', price: 389.0 },
  ],
  'ChatGPT Plus': [
    { name: 'اشتراك شهر واحد (GPT-4o)', price: 79.99, badge: 'شائع' },
    { name: 'اشتراك 3 أشهر معتمد', price: 229.99, badge: 'وفر 10%' },
    { name: 'اشتراك سنوي كامل (حساب خاص)', price: 849.99 },
  ],
  'Gemini Advanced': [
    { name: 'اشتراك شهر واحد (Gemini 2.5 Pro)', price: 74.99, badge: 'شائع' },
    { name: 'اشتراك 3 أشهر متقدم مع 2TB Drive', price: 215.0, badge: 'الأكثر طلباً' },
    { name: 'اشتراك سنوي كامل', price: 799.0 },
  ],
  'Telegram Premium': [
    { name: 'اشتراك 3 أشهر تيليجرام بريميوم', price: 39.99 },
    { name: 'اشتراك 6 أشهر تيليجرام بريميوم', price: 69.99, badge: 'الأكثر طلباً' },
    { name: 'اشتراك 12 شهر (سنة كاملة)', price: 119.99, badge: 'وفر 25%' },
  ],
  'Telegram Stars': [
    { name: '100 نجمة تيليجرام Stars', price: 12.5 },
    { name: '250 نجمة تيليجرام Stars', price: 29.99, badge: 'شائع' },
    { name: '500 نجمة تيليجرام Stars', price: 54.99, badge: 'الأكثر مبيعاً' },
    { name: '1,000 نجمة تيليجرام Stars', price: 99.99 },
    { name: '2,500 نجمة تيليجرام Stars', price: 239.0 },
  ],
  'Telegram Gifts': [
    { name: 'هدية تيليجرام عادية (Gift Box)', price: 18.5 },
    { name: 'هدية تيليجرام فضية نادرة', price: 42.0, badge: 'شائع' },
    { name: 'هدية تيليجرام ذهبية حصرية', price: 89.0, badge: 'مميز' },
  ],
  'Snapchat Plus': [
    { name: 'اشتراك شهر واحد سناب بلس', price: 22.0 },
    { name: 'اشتراك 6 أشهر سناب بلس', price: 95.0, badge: 'الأكثر طلباً' },
    { name: 'اشتراك سنة كاملة سناب بلس', price: 169.0 },
  ],
  'X Premium (Twitter)': [
    { name: 'اشتراك Basic أساسي (شهري)', price: 18.0 },
    { name: 'اشتراك Premium العلامة الزرقاء (شهري)', price: 34.0, badge: 'الأكثر مبيعاً' },
    { name: 'اشتراك Premium Plus بدون إعلانات (شهري)', price: 65.0 },
    { name: 'اشتراك سنوي معتمد العلامة الزرقاء', price: 349.0 },
  ],
  'WhatsApp Services': [
    { name: 'تفعيل رقم دولي مؤكد للواتساب', price: 19.0 },
    { name: 'اشتراك شهر بوت الرد التلقائي للأعمال', price: 45.0, badge: 'شائع' },
    { name: 'حزمة التسويق عبر مجموعات الواتساب', price: 85.0 },
  ],
  'Telegram Services': [
    { name: '1,000 متابع حقيقي للقناة', price: 15.0 },
    { name: '5,000 متابع + تفاعل مشاهدات', price: 49.0, badge: 'الأكثر طلباً' },
    { name: 'حزمة الدعم الكامل للمجموعات والقنوات', price: 95.0 },
  ],
  'Instagram Services': [
    { name: '1,000 متابع لحساب الإنستغرام', price: 20.0 },
    { name: '5,000 متابع خليجي / عربي', price: 79.0, badge: 'الأكثر مبيعاً' },
    { name: 'حزمة 10,000 إعجاب ومشاهدة ريلز', price: 35.0 },
  ],
  'Facebook Services': [
    { name: '1,000 متابع للصفحة أو الملف الشخصي', price: 25.0 },
    { name: '5,000 معجب بالصفحة التجارية', price: 89.0, badge: 'شائع' },
    { name: 'حزمة ترويج المنشورات والوصول', price: 65.0 },
  ],
  'Shahid VIP': [
    { name: 'اشتراك شاهد VIP باقة المسلسلات (شهر)', price: 39.99, badge: 'شائع' },
    { name: 'اشتراك شاهد VIP رياضة ودوري روشن (شهر)', price: 69.99, badge: 'الأكثر طلباً' },
    { name: 'اشتراك شاهد VIP شامل 3 أشهر', price: 109.99 },
    { name: 'اشتراك شاهد VIP سنوي كامل', price: 299.99, badge: 'وفر 35%' },
  ],
  Netflix: [
    { name: 'بطاقة نتفليكس شهر أساسي (Standard)', price: 49.99, badge: 'شائع' },
    { name: 'بطاقة نتفليكس شهر باقة Ultra HD 4K', price: 69.99, badge: 'الأكثر مبيعاً' },
    { name: 'بطاقة نتفليكس 3 أشهر بريميوم', price: 149.99 },
  ],
  'Spotify Premium': [
    { name: 'اشتراك شهر واحد فردي Individual', price: 29.99 },
    { name: 'اشتراك 3 أشهر سبوتيفاي بريميوم', price: 79.99, badge: 'الأكثر طلباً' },
    { name: 'اشتراك عائلي Family (6 حسابات)', price: 49.99 },
  ],
  'Hydra TV IPTV': [
    { name: 'اشتراك 3 أشهر (جميع القنوات والمسلسلات)', price: 45.0 },
    { name: 'اشتراك 6 أشهر هيدرا تيفي مع قنوات 4K', price: 75.0, badge: 'شائع' },
    { name: 'اشتراك سنوي كامل (12 شهر) ثبات تام', price: 129.0, badge: 'الأكثر مبيعاً' },
  ],
  'Nova IPTV': [
    { name: 'اشتراك 3 أشهر نوفا الأصلي', price: 40.0 },
    { name: 'اشتراك 6 أشهر مكتبة أفلام متجددة', price: 70.0, badge: 'شائع' },
    { name: 'اشتراك سنوي كامل سيرفر نوفا الترا', price: 119.0, badge: 'الأفضل ثباتاً' },
  ],
  'TikTok Coins': [
    { name: '350 عملة تيك توك كوينز', price: 19.99 },
    { name: '1,400 عملة تيك توك كوينز', price: 74.99, badge: 'شائع' },
    { name: '3,500 عملة تيك توك كوينز', price: 179.99, badge: 'الأكثر طلباً' },
    { name: '7,000 عملة كبار الداعمين', price: 349.99 },
  ],
  'Bigo Live Diamonds': [
    { name: '210 ماسة بيجو لايف', price: 24.99 },
    { name: '530 ماسة بيجو لايف', price: 59.99, badge: 'شائع' },
    { name: '1,060 ماسة بيجو لايف', price: 115.0, badge: 'الأكثر طلباً' },
    { name: '3,250 ماسة كبار الشخصيات', price: 345.0 },
  ],
  'Imo Diamonds': [
    { name: '100 ماسة إيمو Imo', price: 16.5 },
    { name: '300 ماسة إيمو Imo', price: 44.0, badge: 'شائع' },
    { name: '1,000 ماسة إيمو Imo', price: 135.0 },
  ],
  'Likee Diamonds': [
    { name: '150 ماسة لايكي Likee', price: 19.99 },
    { name: '450 ماسة لايكي Likee', price: 54.0, badge: 'شائع' },
    { name: '1,200 ماسة لايكي Likee', price: 139.0 },
  ],
  'Ahlan Chat': [
    { name: '700 كريستال أهلاً شات', price: 19.99 },
    { name: '2,200 كريستال + بونص', price: 59.99, badge: 'الأكثر طلباً' },
    { name: '5,500 كريستال الغرف الصوتية', price: 145.0 },
  ],
  'YoHo Chat': [
    { name: '1,000 ماسة يوهو شات', price: 24.99 },
    { name: '3,500 ماسة + وسام VIP', price: 79.99, badge: 'شائع' },
    { name: '8,000 ماسة يوهو شات', price: 175.0 },
  ],
  'Sugo Chat': [
    { name: '500 عملة سوجو شات', price: 24.99 },
    { name: '1,500 عملة سوجو شات', price: 69.99, badge: 'الأكثر طلباً' },
    { name: '4,000 عملة سوجو شات VIP', price: 179.0 },
  ],
  'Talk Show': [
    { name: 'حزمة العملات الأساسية تالك شو', price: 29.99 },
    { name: 'حزمة الإرسال المباشر للغرف', price: 75.0, badge: 'شائع' },
    { name: 'عضوية التميز الشهرية للرومات', price: 149.0 },
  ],
  'Kafu Chat': [
    { name: '800 كوينز كفو شات', price: 22.0 },
    { name: '2,500 كوينز كفو شات', price: 64.0, badge: 'شائع' },
    { name: '6,000 كوينز الغرف الصوتية', price: 148.0 },
  ],
  'Party Star': [
    { name: '500 نجمة بارتي ستار', price: 21.0 },
    { name: '1,800 نجمة + بونص الرومات', price: 68.0, badge: 'شائع' },
    { name: '5,000 نجمة كبار الداعمين', price: 165.0 },
  ],
  'Saya Chat': [
    { name: '750 ماسة سايا شات', price: 19.99 },
    { name: '2,400 ماسة سايا شات', price: 59.0, badge: 'الأكثر طلباً' },
    { name: '6,000 ماسة سايا شات VIP', price: 139.0 },
  ],
  'YoYo Chat': [
    { name: '850 كوينز يويو شات', price: 23.5 },
    { name: '2,800 كوينز + صندوق الهدايا', price: 69.0, badge: 'شائع' },
    { name: '7,500 كوينز يويو شات', price: 172.0 },
  ],
  'Windows 11 Pro': [
    { name: 'مفتاح ترخيص دائم لجهاز واحد (Retail)', price: 159.99, badge: 'كود رسمي 100%' },
    { name: 'مفتاح ترخيص دائم لجهازين Pro', price: 279.99, badge: 'وفر 15%' },
    { name: 'مفتاح ترخيص Windows 11 Enterprise', price: 349.99 },
  ],
  'Windows 10 Pro': [
    { name: 'مفتاح ترخيص دائم لجهاز واحد', price: 129.99, badge: 'أصلي' },
    { name: 'مفتاح ترخيص دائم لجهازين', price: 219.99 },
  ],
  'Microsoft Office 365': [
    { name: 'اشتراك سنوي شخصي (1 مستخدم + 1TB OneDrive)', price: 119.99, badge: 'رسمي' },
    { name: 'اشتراك سنوي عائلي (6 مستخدمين + 6TB OneDrive)', price: 199.99, badge: 'الأكثر مبيعاً' },
    { name: 'مفتاح ترخيص دائم Office 2024 Pro Plus', price: 299.99 },
  ],
};

function toSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const RAW_SECTIONS: RawCatalogSection[] = [
  {
    cat: 'games',
    label: 'ألعاب الفيديو والشحن الفوري',
    items: [
      { name: 'PUBG Mobile', image: '/images/games/pubg.png', price: 19.99, popular: true },
      { name: 'Free Fire', image: '/images/games/freefire.png', price: 9.99, popular: true },
      { name: 'Call of Duty Mobile', image: '/images/games/call-of-duty.png', price: 14.99, popular: true },
      { name: 'Fortnite V-Bucks', image: '/images/games/fortnite.png', price: 39.99, popular: true },
      { name: 'eFootball PES', image: '/images/games/efootball.png', price: 18.0, isNew: true, popular: true },
      { name: 'Roblox Robux', image: '/images/games/Roblox.png', price: 24.99, popular: true },
      { name: 'Yalla Ludo', image: '/images/games/yalla-ludo.png', price: 12.99, popular: true },
      { name: 'Jawaker', image: '/images/games/jawaker.png', price: 19.99, popular: true },
      { name: 'Brawl Stars', image: '/images/games/BrawlStars.png', price: 15.0, popular: true },
      { name: 'Clash of Clans', image: '/images/games/clash-of-clans.png', price: 24.99, popular: true },
      { name: 'Clash Royale', image: '/images/games/ClashRoyale.png', price: 24.99 },
      { name: 'Mobile Legends', image: '/images/games/mobile-legends.png', price: 14.99, popular: true },
      { name: 'Genshin Impact', image: '/images/games/genshin-impact.png', price: 26.0, isNew: true },
      { name: 'Minecraft', image: '/images/games/minecraft.png', price: 39.99, popular: true },
      { name: 'Delta Force', image: '/images/games/DeltaForce.png', price: 34.99, isNew: true },
      { name: 'Arena Breakout', image: '/images/games/ArenaBreakout.png', price: 12.0, isNew: true },
      { name: 'Blood Strike', image: '/images/games/BloodStrike.png', price: 11.99, isNew: true },
      { name: 'Farlight 84', image: '/images/games/farlight84.png', price: 12.0, isNew: true },
      { name: 'Apex Legends', image: '/images/games/Apex.png', price: 44.99, isNew: true },
      { name: 'Honor of Kings', image: '/images/games/HonorOfKings.png', price: 12.99, isNew: true },
      { name: 'Whiteout Survival', image: '/images/games/WhiteoutSurvival.png', price: 18.0, isNew: true, popular: true },
      { name: 'Last War: Survival', image: '/images/games/LastWarSurvival.png', price: 16.0, isNew: true },
      { name: 'Revenge of the Sultans', image: '/images/games/revenge-of-the-sultans.png', price: 19.0, popular: true },
      { name: '8 Ball Pool', image: '/images/games/BallPool8.png', price: 15.99, popular: true },
      { name: 'TopTop', image: '/images/games/TopTop.png', price: 15.0, popular: true },
      { name: 'Lords Mobile', image: '/images/games/LordsMobile.png', price: 15.0 },
      { name: 'Boom Beach', image: '/images/games/BoomBeach.png', price: 24.99 },
      { name: 'Hay Day', image: '/images/games/HayDay.png', price: 19.99 },
      { name: 'King Shot', image: '/images/games/Kinfshot.png', price: 14.0 },
      { name: 'King of Avalon', image: '/images/games/KingOfAvalon.png', price: 18.0 },
      { name: 'Ludo Club', image: '/images/games/LudoClub.png', price: 14.99 },
      { name: 'Ludo World', image: '/images/games/LudoWorld.png', price: 14.99 },
      { name: 'Top War Battle Game', image: '/images/games/TopWarBattleGame.png', price: 15.0 },
      { name: 'War Robots', image: '/images/games/WarRobots.png', price: 18.0 },
    ],
  },
  {
    cat: 'cards',
    label: 'بطاقات الشراء والألعاب الرقمية',
    items: [
      { name: 'Google Play', image: '/images/cards/google-play.png', price: 19.99, hasCode: true, popular: true },
      { name: 'Apple Gift Card', image: '/images/cards/Applecard.png', price: 19.99, hasCode: true, popular: true },
      { name: 'iTunes', image: '/images/cards/iTunes.png', price: 37.5, hasCode: true },
      { name: 'PlayStation Store', image: '/images/cards/PlayStation.png', price: 39.99, hasCode: true, popular: true },
      { name: 'Xbox Game Pass', image: '/images/cards/xbox-game-pass.png', price: 59.99, hasCode: true, isNew: true, popular: true },
      { name: 'Razer Gold', image: '/images/cards/razergold.png', price: 19.0, hasCode: true, popular: true },
      { name: 'Virtual Mastercard', image: '/images/cards/Mastercard.png', price: 42.0, hasCode: true, popular: true },
    ],
  },
  {
    cat: 'services',
    label: 'الذكاء الاصطناعي والخدمات الرقمية',
    items: [
      { name: 'ChatGPT Plus', image: '/images/services/chatgpt.png', price: 79.99, isNew: true, popular: true },
      { name: 'Gemini Advanced', image: '/images/services/gemini.png', price: 74.99, isNew: true, popular: true },
      { name: 'Telegram Premium', image: '/images/services/PremiumTelegramSubscription.png', price: 39.99, isNew: true, popular: true },
      { name: 'Telegram Stars', image: '/images/services/TelegramStars.png', price: 12.5, isNew: true, popular: true },
      { name: 'Telegram Gifts', image: '/images/services/BuyingAndsellingTelegramGifts.jpg', price: 18.5, isNew: true },
      { name: 'Snapchat Plus', image: '/images/services/Snapchat.png', price: 22.0, isNew: true },
      { name: 'X Premium (Twitter)', image: '/images/services/x.png', price: 18.0, isNew: true },
      { name: 'WhatsApp Services', image: '/images/services/WhatsApp.png', price: 19.0 },
      { name: 'Telegram Services', image: '/images/services/Telegram.png', price: 15.0 },
      { name: 'Instagram Services', image: '/images/services/instagram.png', price: 20.0 },
      { name: 'Facebook Services', image: '/images/services/facebook.png', price: 25.0 },
    ],
  },
  {
    cat: 'entertainment',
    label: 'الترفيه واشتراكات المشاهدة',
    items: [
      { name: 'Shahid VIP', image: '/images/entertainment/shahid-vip.png', price: 39.99, hasCode: true, popular: true },
      { name: 'Netflix', image: '/images/entertainment/Netflix.png', price: 49.99, hasCode: true, popular: true },
      { name: 'Spotify Premium', image: '/images/entertainment/Spotify.png', price: 29.99, hasCode: true },
      { name: 'Hydra TV IPTV', image: '/images/entertainment/HydraTV.png', price: 45.0, hasCode: true },
      { name: 'Nova IPTV', image: '/images/entertainment/Nova.png', price: 40.0, hasCode: true },
    ],
  },
  {
    cat: 'chat',
    label: 'برامج المحادثات الصوتية واللايف',
    items: [
      { name: 'TikTok Coins', image: '/images/chat/tiktok-coins.png', price: 19.99, popular: true },
      { name: 'Bigo Live Diamonds', image: '/images/chat/Bigolive.png', price: 24.99, popular: true },
      { name: 'Imo Diamonds', image: '/images/chat/imo.png', price: 16.5 },
      { name: 'Likee Diamonds', image: '/images/chat/Likee.png', price: 19.99 },
      { name: 'Ahlan Chat', image: '/images/chat/Ahlan.png', price: 19.99 },
      { name: 'YoHo Chat', image: '/images/chat/YoHo.png', price: 24.99 },
      { name: 'Sugo Chat', image: '/images/chat/Sugo.png', price: 24.99 },
      { name: 'Talk Show', image: '/images/chat/talk-show.png', price: 29.99 },
      { name: 'Kafu Chat', image: '/images/chat/Kafu.png', price: 22.0 },
      { name: 'Party Star', image: '/images/chat/PartyStar.png', price: 21.0 },
      { name: 'Saya Chat', image: '/images/chat/Saya.png', price: 19.99 },
      { name: 'YoYo Chat', image: '/images/chat/YoYochat.png', price: 23.5 },
    ],
  },
  {
    cat: 'pc',
    label: 'أنظمة وبرامج الكمبيوتر',
    items: [
      { name: 'Windows 11 Pro', image: '/images/pc/Windows11.png', price: 159.99, hasCode: true, isNew: true, popular: true },
      { name: 'Windows 10 Pro', image: '/images/pc/Windows10.png', price: 129.99, hasCode: true },
      { name: 'Microsoft Office 365', image: '/images/pc/office-365.png', price: 119.99, hasCode: true, popular: true },
    ],
  },
];

function buildPackages(item: RawCatalogItem): Package[] {
  const rawList: RawPackageEntry[] = PACKAGE_MAP[item.name] || [
    { name: 'الباقة الأساسية', price: item.price || 24.99, badge: 'أساسي' },
    { name: 'الباقة المتقدمة', price: Number(((item.price || 24.99) * 2.2).toFixed(2)), badge: 'شائع' },
    { name: 'باقة كبار المستخدمين VIP', price: Number(((item.price || 24.99) * 4.5).toFixed(2)), badge: 'قيمة متميزة' },
  ];
  const slug = toSlug(item.name);
  return rawList.map((pkg, idx) => ({
    id: `${slug}-pkg-${idx + 1}`,
    name: pkg.name,
    priceSAR: pkg.price,
    badge: pkg.badge,
    popular: pkg.badge === 'الأكثر طلباً' || pkg.badge === 'الأكثر مبيعاً',
  }));
}

/**
 * Validated catalog sections and flat product array (72 products).
 */
export const CATALOG_SECTIONS: CatalogSection[] = RAW_SECTIONS.map((sec) => ({
  cat: sec.cat,
  label: sec.label,
  items: sec.items.map((item) => {
    const slug = toSlug(item.name);
    const hasCode = Boolean(item.hasCode);
    const product: Product = {
      id: slug,
      slug,
      name: item.name,
      nameEn: item.name,
      category: sec.cat,
      categoryLabel: sec.label,
      image: item.image,
      priceSAR: item.price,
      isNew: Boolean(item.isNew),
      popular: Boolean(item.popular),
      hasCode,
      packages: buildPackages(item),
      inputType: hasCode ? 'email' : sec.cat === 'services' ? 'username' : 'playerId',
      inputLabel: hasCode
        ? 'أدخل البريد أو رقم الواتساب لتلقي الكود:'
        : 'أدخل معرف اللاعب (ID) أو رقم الحساب:',
      inputPlaceholder: hasCode
        ? 'مثال: name@example.com أو 05XXXXXXXX'
        : 'مثال: 5128493021 أو اسم المستخدم في اللعبة',
    };
    return product;
  }),
}));

export const ALL_PRODUCTS: Product[] = CATALOG_SECTIONS.flatMap((s) => s.items);

/**
 * Find a catalog product by exact name or ID.
 */
export function findProduct(nameOrId: string): Product | null {
  return (
    ALL_PRODUCTS.find((p) => p.name === nameOrId || p.id === nameOrId || p.slug === nameOrId) || null
  );
}
