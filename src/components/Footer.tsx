import React from 'react';
import { Language, ServiceCategory, SaudiCityId } from '../types';
import { translations } from '../data/translations';
import { SAUDI_CITIES } from '../data/mockData';
import { Phone, Mail, MapPin, ShieldCheck, Heart, Download } from 'lucide-react';

interface FooterProps {
  lang: Language;
  onSelectCategory: (cat: ServiceCategory) => void;
  onSelectCity: (cityId: SaudiCityId) => void;
  onOpenJoinPro: () => void;
  onOpenPolicy: (type: 'terms' | 'privacy' | 'guaranteePolicy') => void;
}

export const Footer: React.FC<FooterProps> = ({
  lang,
  onSelectCategory,
  onSelectCity,
  onOpenJoinPro,
  onOpenPolicy,
}) => {
  const t = translations[lang];

  return (
    <footer className="bg-[#11181C] text-[#94A3B8] pt-16 pb-12 border-t border-[#1F2937]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top 5-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-[#0F5132] text-white flex items-center justify-center font-bold text-base shadow-xs">
                D
              </span>
              <span className="text-xl font-bold tracking-tight text-white">
                {lang === 'ar' ? 'دار سيرف السعودية' : 'DarServe Saudi Arabia'}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed max-w-sm">
              {t.footer.about}
            </p>

            <div className="pt-2 space-y-1 text-xs text-[#64748B]">
              <div>{t.footer.crNumber}</div>
              <div>{t.footer.vatNumber}</div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenJoinPro}
                className="px-4 py-2 text-xs font-bold text-emerald-300 bg-emerald-950/60 hover:bg-emerald-900/80 border border-emerald-800 rounded-xl transition-colors cursor-pointer"
              >
                + {t.nav.joinAsPro}
              </button>
            </div>
          </div>

          {/* Column 1: Saudi Cities */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.citiesCol}
            </h4>
            <ul className="space-y-2 text-xs">
              {SAUDI_CITIES.map((c) => (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCity(c.id)}
                    className="hover:text-white transition-colors cursor-pointer text-start flex items-center justify-between w-full"
                  >
                    <span>{lang === 'ar' ? c.nameAr : c.nameEn}</span>
                    <span className="text-[10px] text-[#64748B]">{c.activeProsCount} pros</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Core Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.servicesCol}
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { id: 'ac', labelEn: 'AC Repair & Cleaning', labelAr: 'صيانة وغسيل مكيفات' },
                { id: 'cleaning', labelEn: 'Home Cleaning', labelAr: 'نظافة سكنية' },
                { id: 'deep_cleaning', labelEn: 'Villa Deep Cleaning', labelAr: 'تنظيف فلل عميق' },
                { id: 'plumbing', labelEn: 'Plumbing & Leaks', labelAr: 'السباكة والتسريبات' },
                { id: 'electrical', labelEn: 'Electrical Overhaul', labelAr: 'الكهرباء والقواطع' },
                { id: 'emergency', labelEn: '24/7 Emergency Dispatch', labelAr: 'طوارئ 24 ساعة' },
              ].map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategory(s.id as ServiceCategory);
                      const el = document.getElementById('services');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors cursor-pointer text-start"
                  >
                    {lang === 'ar' ? s.labelAr : s.labelEn}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Customer Care & Policies */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.supportCol}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2">
                <Phone className="w-3.5 h-3.5 text-[#0F5132] shrink-0 mt-0.5" />
                <a href="tel:920032773" className="hover:text-white transition-colors tabular-nums">
                  9200 32773 (24/7)
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="w-3.5 h-3.5 text-[#0F5132] shrink-0 mt-0.5" />
                <a href="mailto:care@darserve.sa" className="hover:text-white transition-colors">
                  care@darserve.sa
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#0F5132] shrink-0 mt-0.5" />
                <span>{t.footer.hq}</span>
              </li>
            </ul>

            <div className="pt-2 border-t border-[#1F2937] space-y-1.5 text-[11px]">
              <div>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('terms')}
                  className="hover:text-white text-[#94A3B8] transition-colors cursor-pointer"
                >
                  {t.footer.terms}
                </button>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('privacy')}
                  className="hover:text-white text-[#94A3B8] transition-colors cursor-pointer"
                >
                  {t.footer.privacy}
                </button>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => onOpenPolicy('guaranteePolicy')}
                  className="hover:text-white text-[#94A3B8] transition-colors cursor-pointer"
                >
                  {t.footer.guaranteePolicy}
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#1F2937] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-4">
            <span className="text-[#0F5132] font-semibold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Saudi Ministry of Commerce Licensed</span>
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
