// src/components/CompaniesManagement.jsx
import { useState, useMemo } from 'react';
import { toast } from 'react-toastify';
import {
  Building2,
  PlusCircle,
  Search,
  Loader2,
  RefreshCw,
  Lock,
  Check,
} from 'lucide-react';
import { useCompanies } from '../lib/CompaniesContext';
import { COMPANY_COLOR_OPTIONS } from '../lib/constants';

const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString('ar-EG', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'شركة أساسية';

export default function CompaniesManagement() {
  const { companies, loading, refreshCompanies, addCompany } = useCompanies();

  const [name, setName] = useState('');
  const [selectedColor, setSelectedColor] = useState('blue');
  const [submitting, setSubmitting] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCompanies = useMemo(() => {
    const list = Array.isArray(companies) ? companies : [];
    const q = searchTerm.trim().toLowerCase();
    if (!q) return list;
    return list.filter((c) => c?.name?.toLowerCase().includes(q));
  }, [companies, searchTerm]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleaned = name.trim().replace(/\s+/g, ' ');
    if (cleaned.length < 2) {
      toast.warning('أدخل اسم الشركة (حرفين على الأقل)');
      return;
    }

    setSubmitting(true);
    try {
      await addCompany(cleaned, selectedColor);
      toast.success(`تمت إضافة "${cleaned}" إلى قائمة الشركات بنجاح`);
      setName('');
      // Cycle to next color for convenience
      const idx = COMPANY_COLOR_OPTIONS.findIndex((c) => c.id === selectedColor);
      const nextColor = COMPANY_COLOR_OPTIONS[(idx + 1) % COMPANY_COLOR_OPTIONS.length]?.id || 'blue';
      setSelectedColor(nextColor);
    } catch (err) {
      toast.error(err?.data?.message || 'تعذّر إضافة الشركة');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* ── Page heading ───────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Building2 size={22} className="text-blue-600" />
            إدارة الشركات
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            عرض قائمة الشركات المتاحة للمستخدمين وإضافة شركات جديدة
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-600 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-full">
            {Array.isArray(companies) ? companies.length : 0} شركة
          </span>
          <button
            type="button"
            onClick={() => refreshCompanies()}
            disabled={loading}
            title="تحديث القائمة"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors disabled:opacity-50"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            <span className="hidden sm:inline">تحديث</span>
          </button>
        </div>
      </div>

      {/* ── Add company card ───────────────────────────────────────────────── */}
      <form
        onSubmit={handleSubmit}
        className="bg-white border border-slate-200 shadow-sm rounded-2xl p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <PlusCircle size={16} className="text-blue-600" />
            إضافة شركة جديدة
          </h2>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
            <Lock size={11} />
            الإضافة فقط — لا يمكن حذف الشركات للحفاظ على سجلات الشحنات
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label htmlFor="new-company-name" className="block text-xs text-slate-600 mb-1.5 font-medium">
              اسم الشركة <span className="text-red-500">*</span>
            </label>
            <input
              id="new-company-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: شركة النيل للصناعات الهندسية"
              disabled={submitting}
              className="w-full bg-white border border-slate-300 text-slate-800 placeholder-slate-400 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all text-right"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              disabled={submitting || name.trim().length < 2}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-600/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? <Loader2 size={16} className="animate-spin" /> : <PlusCircle size={16} />}
              إضافة الشركة
            </button>
          </div>
        </div>

        {/* Color picker + live preview */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="space-y-1.5">
            <p className="text-xs font-medium text-slate-600">لون الشارة المميز للشركة:</p>
            <div className="flex flex-wrap items-center gap-2">
              {COMPANY_COLOR_OPTIONS.map((opt) => {
                const isSelected = selectedColor === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedColor(opt.id)}
                    title={opt.label}
                    aria-label={opt.label}
                    className={`w-7 h-7 rounded-full bg-${opt.id}-400 border-2 flex items-center justify-center transition-transform
                      ${isSelected ? 'border-slate-800 scale-110 ring-2 ring-slate-300' : 'border-white shadow-sm hover:scale-105'}`}
                  >
                    {isSelected && <Check size={13} className="text-white drop-shadow" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live badge preview */}
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 self-start md:self-auto">
            <span className="text-xs text-slate-500">معاينة:</span>
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-full bg-${selectedColor}-100 text-${selectedColor}-800 border border-${selectedColor}-200`}
            >
              {name.trim() || 'اسم الشركة الجديدة'}
            </span>
          </div>
        </div>
      </form>

      {/* ── Companies list ─────────────────────────────────────────────────── */}
      <div className="bg-white border border-slate-200 shadow-sm rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-sm font-bold text-slate-800">
            قائمة الشركات المسجلة ({filteredCompanies.length})
          </h2>
          <div className="relative w-full sm:w-72">
            <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="بحث في الشركات..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pe-9 ps-3 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all"
            />
          </div>
        </div>

        {loading && filteredCompanies.length === 0 ? (
          <div className="flex items-center justify-center py-16 text-slate-400">
            <Loader2 size={24} className="animate-spin" />
          </div>
        ) : filteredCompanies.length === 0 ? (
          <p className="text-center text-sm text-slate-500 py-14">
            لا توجد شركات مطابقة للبحث
          </p>
        ) : (
          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCompanies.map((company, idx) => {
              const accent = company.color || 'slate';
              return (
                <div
                  key={company._id || company.name}
                  className={`bg-white border border-slate-200 hover:border-${accent}-300 rounded-xl overflow-hidden shadow-sm transition-all`}
                >
                  <div className={`h-1 bg-${accent}-400`} />
                  <div className="p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full bg-${accent}-100 text-${accent}-800 border border-${accent}-200`}
                      >
                        {company.name}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">#{idx + 1}</span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-100">
                      <span>{formatDate(company.createdAt)}</span>
                      {company.createdBy ? (
                        <span className="truncate max-w-[140px]" title={`أضافها: ${company.createdBy}`}>
                          أضافها: {company.createdBy}
                        </span>
                      ) : (
                        <span className="text-slate-400">مدرجة بالنظام</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
