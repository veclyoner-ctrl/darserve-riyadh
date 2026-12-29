import React from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { Smartphone, QrCode, Star, ShieldCheck, Download } from 'lucide-react';

interface AppDownloadSectionProps {
  lang: Language;
  onAppDownloadClick: () => void;
}

export const AppDownloadSection: React.FC<AppDownloadSectionProps> = ({
  lang,
  onAppDownloadClick,
}) => {
  const t = translations[lang];

  return (
    <section className="py-16 lg:py-24 border-b border-[#E6E3DC] bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="p-8 sm:p-12 rounded-3xl bg-[#11181C] text-white overflow-hidden relative shadow-lg">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Content on left */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold text-emerald-300 bg-white/10 backdrop-blur-xs">
                <Smartphone className="w-3.5 h-3.5" />
                <span>{t.appDownload.badge}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
                {t.appDownload.title}
              </h2>

              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed max-w-xl">
                {t.appDownload.subtitle}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onAppDownloadClick}
                  className="px-5 py-3 rounded-xl bg-white text-[#11181C] hover:bg-[#F3F2EE] font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer shadow-sm"
                >
                  <Download className="w-4 h-4 text-[#0F5132]" />
                  <span>{t.appDownload.appStore}</span>
                </button>

                <button
                  type="button"
                  onClick={onAppDownloadClick}
                  className="px-5 py-3 rounded-xl bg-[#1F2937] hover:bg-[#374151] text-white border border-[#374151] font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4 text-emerald-400" />
                  <span>{t.appDownload.googlePlay}</span>
                </button>
              </div>

              {/* Review proof */}
              <div className="pt-2 flex items-center gap-2 text-xs text-[#94A3B8]">
                <div className="flex text-amber-400">
                  {'★★★★★'}
                </div>
                <span>4.9 Stars on Saudi App Store (12k+ Ratings)</span>
              </div>
            </div>

            {/* QR code card preview on right */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="p-6 bg-white rounded-2xl text-[#11181C] shadow-xl text-center space-y-3 max-w-xs w-full">
                <div className="w-44 h-44 mx-auto bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] p-3 flex flex-col items-center justify-center">
                  {/* Clean SVG QR pattern */}
                  <svg className="w-full h-full text-[#11181C]" viewBox="0 0 100 100" fill="currentColor">
                    <rect x="10" y="10" width="24" height="24" rx="2" fill="none" stroke="currentColor" strokeWidth="6" />
                    <rect x="18" y="18" width="8" height="8" />
                    <rect x="66" y="10" width="24" height="24" rx="2" fill="none" stroke="currentColor" strokeWidth="6" />
                    <rect x="74" y="18" width="8" height="8" />
                    <rect x="10" y="66" width="24" height="24" rx="2" fill="none" stroke="currentColor" strokeWidth="6" />
                    <rect x="18" y="74" width="8" height="8" />
                    <rect x="44" y="14" width="8" height="8" />
                    <rect x="44" y="30" width="8" height="8" />
                    <rect x="44" y="44" width="12" height="12" />
                    <rect x="22" y="44" width="8" height="8" />
                    <rect x="66" y="44" width="8" height="8" />
                    <rect x="78" y="60" width="8" height="8" />
                    <rect x="66" y="74" width="16" height="8" />
                    <rect x="44" y="66" width="8" height="16" />
                  </svg>
                </div>
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-[#11181C] block">
                    DarServe Mobile App
                  </span>
                  <span className="text-[11px] text-[#6B7280]">
                    iOS 17+ & Android 14+ Compatible
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
