import React from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { CalendarCheck, PhoneCall, Zap } from 'lucide-react';

interface StickyMobileBarProps {
  lang: Language;
  onOpenBooking: () => void;
  onGoToInstantMatch: () => void;
}

export const StickyMobileBar: React.FC<StickyMobileBarProps> = ({
  lang,
  onOpenBooking,
  onGoToInstantMatch,
}) => {
  const t = translations[lang];

  return (
    <div className="md:hidden fixed bottom-0 start-0 end-0 z-30 bg-[#FAFAF8]/95 backdrop-blur-md border-t border-[#E6E3DC] px-4 py-2.5 shadow-lg flex items-center justify-between gap-2">
      <a
        href="tel:920032773"
        className="p-2.5 rounded-xl border border-[#E6E3DC] bg-white text-[#11181C] hover:bg-[#F3F2EE] flex items-center justify-center shrink-0 cursor-pointer"
        title="24/7 Hotline"
      >
        <PhoneCall className="w-4 h-4 text-[#0F5132]" />
      </a>

      <button
        type="button"
        onClick={onGoToInstantMatch}
        className="px-3 py-2.5 rounded-xl border border-[#0F5132]/30 bg-[#EDF4F0] text-[#0F5132] font-bold text-xs flex items-center justify-center gap-1 shrink-0 cursor-pointer"
      >
        <Zap className="w-3.5 h-3.5 fill-[#0F5132]" />
        <span>{lang === 'ar' ? 'المطابقة' : 'Match'}</span>
      </button>

      <button
        type="button"
        onClick={onOpenBooking}
        className="flex-1 py-2.5 px-4 bg-[#0F5132] hover:bg-[#0B3D26] text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
      >
        <CalendarCheck className="w-4 h-4" />
        <span>{t.nav.bookNow}</span>
      </button>
    </div>
  );
};
