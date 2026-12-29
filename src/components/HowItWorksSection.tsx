import React from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { Calendar, MessageSquare, ShieldCheck, CheckCircle } from 'lucide-react';

interface HowItWorksSectionProps {
  lang: Language;
  onOpenBookingModal: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({
  lang,
  onOpenBookingModal,
}) => {
  const t = translations[lang];

  return (
    <section id="how-it-works" className="py-16 lg:py-24 border-b border-[#E6E3DC] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mb-12 space-y-2">
          <span className="text-xs font-semibold tracking-wider text-[#0F5132] uppercase">
            {t.howItWorks.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#11181C]">
            {t.howItWorks.title}
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563]">
            {t.howItWorks.subtitle}
          </p>
        </div>

        {/* 3 Step Sequence with clean human editorial numbering */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Step 1 */}
          <div className="p-6 bg-[#FAFAF8] rounded-2xl border border-[#E6E3DC] space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0F5132] tracking-wider uppercase">
                  {lang === 'ar' ? 'الخطوة الأولى' : 'Step 01'}
                </span>
                <Calendar className="w-5 h-5 text-[#0F5132]" />
              </div>
              <h3 className="text-lg font-bold text-[#11181C]">
                {t.howItWorks.step1Title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                {t.howItWorks.step1Desc}
              </p>
            </div>
            <div className="text-[11px] font-medium text-[#6B7280] pt-3 border-t border-[#E6E3DC]">
              {lang === 'ar' ? 'تأكيد فوري دون انتظار المكالمات' : 'Instant booking in 60 seconds'}
            </div>
          </div>

          {/* Step 2 */}
          <div className="p-6 bg-[#FAFAF8] rounded-2xl border border-[#E6E3DC] space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0F5132] tracking-wider uppercase">
                  {lang === 'ar' ? 'الخطوة الثانية' : 'Step 02'}
                </span>
                <MessageSquare className="w-5 h-5 text-[#0F5132]" />
              </div>
              <h3 className="text-lg font-bold text-[#11181C]">
                {t.howItWorks.step2Title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                {t.howItWorks.step2Desc}
              </p>
            </div>
            <div className="text-[11px] font-medium text-[#6B7280] pt-3 border-t border-[#E6E3DC]">
              {lang === 'ar' ? 'متابعة عبر الخرائط ومحادثة فورية' : 'Live specialist tracking & chat'}
            </div>
          </div>

          {/* Step 3 */}
          <div className="p-6 bg-[#FAFAF8] rounded-2xl border border-[#E6E3DC] space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0F5132] tracking-wider uppercase">
                  {lang === 'ar' ? 'الخطوة الثالثة' : 'Step 03'}
                </span>
                <ShieldCheck className="w-5 h-5 text-[#0F5132]" />
              </div>
              <h3 className="text-lg font-bold text-[#11181C]">
                {t.howItWorks.step3Title}
              </h3>
              <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                {t.howItWorks.step3Desc}
              </p>
            </div>
            <div className="text-[11px] font-medium text-[#6B7280] pt-3 border-t border-[#E6E3DC]">
              {lang === 'ar' ? 'ضمان 30 يوماً وفواتير إلكترونية' : '30-Day guarantee & ZATCA invoice'}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
