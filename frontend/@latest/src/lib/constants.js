// src/lib/constants.js
/**
 * Default seed list of company names and their corresponding theme colors.
 * Runtime company lists are fetched from MongoDB via CompaniesContext,
 * using these values as an instant offline/initial fallback.
 */

export const COMPANIES = [
  'مصانع الترياق',
  'شركة الزامل',
  'شركة الزامل للهياكل الفولاذية',
  'شركة الزامل للمباني الحديدية',
  'مصنع الصفوة للصناعات البلاستيكية',
  'الصفوة برايت باك',
  'بافت للتصنيع و التنمية',
  'المؤسسة المصرية',
  'الفا اوميجا'
];

// Provide distinct, consistent colors for the UI badges based on the company name.
export const COMPANY_COLOR = {
  'مصانع الترياق': 'blue',
  'شركة الزامل': 'sky',
  'شركة الزامل للهياكل الفولاذية': 'indigo',
  'شركة الزامل للمباني الحديدية': 'cyan',
  'مصنع الصفوة للصناعات البلاستيكية': 'emerald',
  'الصفوة برايت باك': 'teal',
  'بافت للتصنيع و التنمية': 'violet',
  'المؤسسة المصرية': 'amber',
  'الفا اوميجا': 'rose'
};

// Curated palette of Tailwind color tokens (safelisted in tailwind.config.js)
export const COMPANY_COLOR_OPTIONS = [
  { id: 'blue',    label: 'أزرق' },
  { id: 'sky',     label: 'سماوي' },
  { id: 'indigo',  label: 'نيلي' },
  { id: 'cyan',    label: 'فيروزي' },
  { id: 'emerald', label: 'زمردي' },
  { id: 'teal',    label: 'أخضر بحري' },
  { id: 'violet',  label: 'بنفسجي' },
  { id: 'purple',  label: 'أرجواني' },
  { id: 'amber',   label: 'كهرماني' },
  { id: 'orange',  label: 'برتقالي' },
  { id: 'rose',    label: 'وردي' },
  { id: 'pink',    label: 'زهري' },
  { id: 'slate',   label: 'رمادي' },
];
