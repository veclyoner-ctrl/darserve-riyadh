import React, { useState } from 'react';
import { Language, GuaranteeClaim, Booking } from '../types';
import { translations } from '../data/translations';
import { ShieldCheck, CheckCircle2, RotateCcw, AlertCircle, Clock, X, ArrowRight } from 'lucide-react';

interface GuaranteeSectionProps {
  lang: Language;
  claims: GuaranteeClaim[];
  userBookings: Booking[];
  onOpenClaimModal: () => void;
}

export const GuaranteeSection: React.FC<GuaranteeSectionProps> = ({
  lang,
  claims,
  userBookings,
  onOpenClaimModal,
}) => {
  const t = translations[lang];

  return (
    <section id="guarantee" className="py-16 lg:py-24 border-b border-[#E6E3DC] bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Banner Container */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#FAFAF8] border border-[#E6E3DC] space-y-8">
          
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#0F5132] bg-[#EDF4F0]">
              <ShieldCheck className="w-4 h-4" />
              <span>{t.guarantee.badge}</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#11181C]">
              {t.guarantee.title}
            </h2>

            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              {t.guarantee.subtitle}
            </p>
          </div>

          {/* 3 Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="p-5 bg-white rounded-2xl border border-[#E6E3DC] space-y-2 shadow-2xs">
              <span className="text-xs font-bold text-[#0F5132] uppercase tracking-wider block">
                01. 30-Day Recurrence Free Fix
              </span>
              <p className="text-xs text-[#4B5563] leading-relaxed">
                {lang === 'ar'
                  ? 'إذا ظهر نفس العطل الميكانيكي أو تسريب الفريون خلال 30 يوماً، يتم إرسال كبير الفنيين لإصلاحه مجاناً دون أي تكلفة عمالة.'
                  : 'If the same mechanical fault or leak reoccurs within 30 days, a senior engineer is dispatched to resolve it at zero labor cost.'}
              </p>
            </div>

            <div className="p-5 bg-white rounded-2xl border border-[#E6E3DC] space-y-2 shadow-2xs">
              <span className="text-xs font-bold text-[#0F5132] uppercase tracking-wider block">
                02. Punctuality & Property Care
              </span>
              <p className="text-xs text-[#4B5563] leading-relaxed">
                {lang === 'ar'
                  ? 'يلتزم فنيونا بارتداء أغطية الأحذية واستخدام حصائر العمل لحماية الرخام والأرضيات، والتواجد في الموعد المحدد.'
                  : 'Technicians wear clean overshoe covers, use floor protection mats, and adhere to strict arrival windows.'}
              </p>
            </div>

            <div className="p-5 bg-white rounded-2xl border border-[#E6E3DC] space-y-2 shadow-2xs">
              <span className="text-xs font-bold text-[#0F5132] uppercase tracking-wider block">
                03. 100% Transparent Invoicing
              </span>
              <p className="text-xs text-[#4B5563] leading-relaxed">
                {lang === 'ar'
                  ? 'جميع الرسوم محددة سلفاً مع فواتير ضريبية نظامية معتمدة من هيئة الزكاة والضريبة والجمارك (ZATCA).'
                  : 'Upfront rates with itemized ZATCA electronic tax invoices. Zero surprise surcharges or roadside bargaining.'}
              </p>
            </div>
          </div>

          {/* Claim Action Bar */}
          <div className="pt-4 border-t border-[#E6E3DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-xs text-[#6B7280]">
              {lang === 'ar'
                ? 'هل واجهتك أي ملاحظة على صيانة تمت مؤخراً؟ نضمن لك حقك بالكامل.'
                : 'Encountered an issue with a recent service visit? We guarantee your complete satisfaction.'}
            </div>

            <button
              type="button"
              onClick={onOpenClaimModal}
              className="px-6 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-xl transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer self-start sm:self-auto"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.guarantee.submitClaimBtn}</span>
            </button>
          </div>

          {/* Active Claims List if any exist */}
          {claims.length > 0 && (
            <div className="pt-4 border-t border-[#E6E3DC] space-y-3">
              <h4 className="text-xs font-bold text-[#11181C] uppercase tracking-wider">
                {t.guarantee.claimStatusTitle}
              </h4>

              <div className="space-y-2.5">
                {claims.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 bg-white rounded-xl border border-[#E6E3DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-[#11181C]">{c.id}</span>
                        <span className="text-[#6B7280]">· Booking Ref: {c.bookingRef}</span>
                        <span className="text-[#6B7280]">({c.serviceName})</span>
                      </div>
                      <p className="text-[#4B5563] text-xs">{c.description}</p>
                    </div>

                    <div className="shrink-0 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#EDF4F0] text-[#0F5132]">
                        {c.status === 'received'
                          ? t.guarantee.statusReceived
                          : c.status === 'investigating'
                          ? t.guarantee.statusInvestigating
                          : c.status === 'engineer_dispatched'
                          ? t.guarantee.statusDispatched
                          : t.guarantee.statusResolved}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
