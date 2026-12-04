// api/models/Company.js
const mongoose = require('mongoose');

const ALLOWED_COMPANY_COLORS = [
  'blue',
  'sky',
  'indigo',
  'cyan',
  'emerald',
  'teal',
  'violet',
  'purple',
  'amber',
  'orange',
  'rose',
  'pink',
  'slate',
];

const DEFAULT_COMPANIES = [
  { name: 'مصانع الترياق', color: 'blue' },
  { name: 'شركة الزامل', color: 'sky' },
  { name: 'شركة الزامل للهياكل الفولاذية', color: 'indigo' },
  { name: 'شركة الزامل للمباني الحديدية', color: 'cyan' },
  { name: 'مصنع الصفوة للصناعات البلاستيكية', color: 'emerald' },
  { name: 'الصفوة برايت باك', color: 'teal' },
  { name: 'بافت للتصنيع و التنمية', color: 'violet' },
  { name: 'المؤسسة المصرية', color: 'amber' },
  { name: 'الفا اوميجا', color: 'rose' },
];

const companySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'اسم الشركة مطلوب'],
      unique: true,
      trim: true,
    },
    color: {
      type: String,
      enum: ALLOWED_COMPANY_COLORS,
      default: 'slate',
    },
    createdBy: {
      type: String,
      default: null,
    },
  },
  { timestamps: true }
);

const Company = mongoose.model('Company', companySchema);
Company.ALLOWED_COMPANY_COLORS = ALLOWED_COMPANY_COLORS;
Company.DEFAULT_COMPANIES = DEFAULT_COMPANIES;

module.exports = Company;
