import React from 'react';
import { Language } from '../types';

interface MarqueeTickerProps {
  lang: Language;
}

export const MarqueeTicker: React.FC<MarqueeTickerProps> = ({ lang }) => {
  const items = [
    { en: 'Al Olaya District · Riyadh', ar: 'حي العليا · الرياض' },
    { en: 'High-Pressure AC Deep Clean', ar: 'غسيل مكيفات سبليت بالضغط' },
    { en: 'Hittin District · Riyadh', ar: 'حي حطين · الرياض' },
    { en: 'Thermal Breaker Diagnostic', ar: 'فحص القواطع بالكاميرا الحرارية' },
    { en: 'Al Malaz · Riyadh', ar: 'حي الملز · الرياض' },
    { en: 'Non-Invasive Leak Detection', ar: 'كشف تسربات المياه بدون تكسير' },
    { en: 'Al Narjis · North Riyadh', ar: 'حي النرجس · شمال الرياض' },
    { en: 'Villa Deep Scrub & Polishing', ar: 'جلي وتلميع رخام الفلل' },
    { en: 'Diplomatic Quarter (Al Safarat)', ar: 'حي السفارات · الرياض' },
    { en: '24/7 Emergency Dispatch', ar: 'طوارئ فورية 24 ساعة' },
    { en: 'Jeddah Corniche & Al Rawdah', ar: 'كورنيش جدة والروضة' },
    { en: 'Dammam & Al Khobar Hub', ar: 'حاضرة الدمام والخبر' },
  ];

  return (
    <div className="bg-white border-y border-[#E6E3DC] py-3 overflow-hidden select-none">
      <div className="flex w-max animate-marquee space-x-8 space-x-reverse text-xs font-semibold text-[#4B5563]">
        {[...items, ...items].map((item, idx) => (
          <div key={idx} className="flex items-center gap-4 shrink-0 px-2">
            <span>{lang === 'ar' ? item.ar : item.en}</span>
            <span className="text-[#0F5132] font-bold">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
};
