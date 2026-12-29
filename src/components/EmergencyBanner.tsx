import React from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { PhoneCall, Zap, Clock, ShieldAlert } from 'lucide-react';

interface EmergencyBannerProps {
  lang: Language;
  onBookEmergency: () => void;
}

export const EmergencyBanner: React.FC<EmergencyBannerProps> = ({ lang, onBookEmergency }) => {
  const t = translations[lang];

  return (
    <div className="bg-[#11181C] text-white py-10 px-4 sm:px-6 lg:px-8 border-y border-[#334155]">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        
        <div className="space-y-2 max-w-2xl">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F87171]">
            <Zap className="w-4 h-4 fill-[#F87171]" />
            <span>{t.emergencyBanner.tag}</span>
            <span aria-hidden="true">·</span>
            <span>{lang === 'ar' ? 'وصول أقل من 45 دقيقة' : '< 45 Mins Arrival'}</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            {t.emergencyBanner.title}
          </h3>

          <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
            {t.emergencyBanner.description}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <a
            href="tel:920032773"
            className="px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#1F2937] hover:bg-[#374151] border border-[#4B5563] rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <PhoneCall className="w-4 h-4 text-[#F87171]" />
            <span className="tabular-nums">9200 32773</span>
          </a>

          <button
            onClick={onBookEmergency}
            className="px-5 py-2.5 text-xs sm:text-sm font-bold text-[#11181C] bg-[#FEF2F2] hover:bg-white rounded-lg transition-all shadow-sm flex items-center justify-center gap-2"
          >
            <ShieldAlert className="w-4 h-4 text-[#9B2C2C]" />
            <span>{t.emergencyBanner.bookOnlineBtn}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
