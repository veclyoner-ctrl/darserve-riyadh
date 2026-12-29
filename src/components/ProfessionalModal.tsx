import React from 'react';
import { Language, Professional, Review } from '../types';
import { translations } from '../data/translations';
import { RIYADH_DISTRICTS } from '../data/mockData';
import { X, Star, ShieldCheck, CheckCircle2, MapPin, Calendar, Clock, Award, MessageSquare } from 'lucide-react';

interface ProfessionalModalProps {
  lang: Language;
  pro: Professional | null;
  reviews: Review[];
  onClose: () => void;
  onBookPro: (pro: Professional) => void;
  onOpenLeaveReview: (pro: Professional) => void;
}

export const ProfessionalModal: React.FC<ProfessionalModalProps> = ({
  lang,
  pro,
  reviews,
  onClose,
  onBookPro,
  onOpenLeaveReview,
}) => {
  if (!pro) return null;
  const t = translations[lang];

  const proReviews = reviews.filter((r) => r.professionalId === pro.id);

  // Map district ids to names
  const districtNames = pro.districtsCovered.map((id) => {
    const d = RIYADH_DISTRICTS.find((item) => item.id === id);
    return d ? (lang === 'ar' ? d.nameAr : d.nameEn) : id;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-[#E6E3DC] overflow-hidden animate-modal-in max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="p-4 sm:p-5 border-b border-[#E6E3DC] flex items-center justify-between bg-[#FAFAF8]">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0F5132]" />
            <span className="text-xs font-semibold text-[#0F5132] uppercase tracking-wider">
              {t.prosSection.verifiedBadge}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#11181C] hover:bg-[#F3F2EE] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal scrollable body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Main Hero Card */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-start">
            <div className="w-24 h-24 rounded-2xl overflow-hidden bg-[#F3F2EE] border border-[#E6E3DC] shrink-0">
              <img
                src={pro.avatar}
                alt={lang === 'ar' ? pro.nameAr : pro.nameEn}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-1.5 flex-1">
              <h2 className="text-xl sm:text-2xl font-bold text-[#11181C]">
                {lang === 'ar' ? pro.nameAr : pro.nameEn}
              </h2>
              <p className="text-sm font-medium text-[#0F5132]">
                {lang === 'ar' ? pro.titleAr : pro.titleEn}
              </p>

              {/* Rating and badges */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1 text-xs text-[#4B5563]">
                <div className="flex items-center gap-1 font-bold text-[#11181C]">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="tabular-nums text-sm">{pro.rating}</span>
                  <span className="text-xs text-[#6B7280]">({pro.reviewCount} reviews)</span>
                </div>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums font-semibold text-[#11181C]">
                  {pro.jobsCompleted} {t.prosSection.jobs}
                </span>
                <span aria-hidden="true">·</span>
                <span>{pro.yearsExperience} {t.prosSection.experience}</span>
              </div>
            </div>
          </div>

          {/* Bio statement */}
          <div className="p-4 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] space-y-1 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
            <span className="text-xs font-semibold text-[#11181C] block">
              {lang === 'ar' ? 'نبذة مهنية ومعتمدة:' : 'Professional Background:'}
            </span>
            <p>{lang === 'ar' ? pro.bioAr : pro.bioEn}</p>
          </div>

          {/* Skills & Certifications */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#11181C]">
              {lang === 'ar' ? 'المهارات والاعتمادات التقنية' : 'Verified Capabilities & Skills'}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {pro.skills.map((skill, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 p-2.5 rounded-lg bg-white border border-[#E6E3DC] text-xs text-[#11181C]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0F5132] shrink-0" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Riyadh Coverage Zones */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#11181C]">
              {lang === 'ar' ? 'الأحياء المشمولة بالزيارة الفورية' : 'Priority Riyadh Districts Covered'}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {districtNames.map((name, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 text-xs font-medium text-[#4B5563] bg-[#F3F2EE] rounded-md"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>

          {/* Customer Reviews Section */}
          <div className="pt-4 border-t border-[#E6E3DC] space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-[#11181C]">
                {lang === 'ar' ? `تقييمات العملاء (${proReviews.length})` : `Verified Customer Reviews (${proReviews.length})`}
              </h4>
              <button
                onClick={() => onOpenLeaveReview(pro)}
                className="text-xs font-semibold text-[#0F5132] hover:underline flex items-center gap-1"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{t.reviewModal.title}</span>
              </button>
            </div>

            {proReviews.length === 0 ? (
              <p className="text-xs text-[#6B7280] italic">
                {lang === 'ar' ? 'لا توجد مراجعات مسجلة بعد لهذا الفني.' : 'No customer reviews published yet for this specialist.'}
              </p>
            ) : (
              <div className="space-y-3">
                {proReviews.map((rev) => (
                  <div key={rev.id} className="p-3 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <div className="font-semibold text-[#11181C] flex items-center gap-1.5">
                        <span>{rev.userName}</span>
                        <span className="text-[11px] text-[#6B7280] font-normal">· {rev.userDistrict}</span>
                      </div>
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-500" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-[#4B5563] leading-relaxed">
                      {lang === 'ar' ? rev.commentAr : rev.commentEn}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Footer actions */}
        <div className="p-4 border-t border-[#E6E3DC] bg-[#FAFAF8] flex items-center justify-between gap-4">
          <div>
            <div className="text-[11px] text-[#6B7280]">
              {lang === 'ar' ? 'تكلفة الزيارة الأساسية:' : 'Base service visit:'}
            </div>
            <div className="text-base font-bold text-[#11181C] tabular-nums">
              {pro.hourlyRate} {t.servicesSection.sar}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-[#4B5563] hover:text-[#11181C] hover:bg-[#F3F2EE] rounded-lg transition-colors"
            >
              {t.bookingModal.back}
            </button>
            <button
              onClick={() => {
                onClose();
                onBookPro(pro);
              }}
              className="px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-lg transition-colors shadow-xs"
            >
              {t.prosSection.bookPro}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
