import React from 'react';
import { Language, DistrictInfo, SaudiCityInfo } from '../types';
import { translations } from '../data/translations';
import { MapPin, Users, Clock, ArrowUpRight } from 'lucide-react';

interface DistrictsSectionProps {
  lang: Language;
  currentCity: SaudiCityInfo;
  selectedDistrictId: string;
  onSelectDistrict: (districtId: string) => void;
}

export const DistrictsSection: React.FC<DistrictsSectionProps> = ({
  lang,
  currentCity,
  selectedDistrictId,
  onSelectDistrict,
}) => {
  const t = translations[lang];

  return (
    <section id="districts" className="py-16 lg:py-24 border-b border-[#E6E3DC] bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mb-12 space-y-2">
          <span className="text-xs font-semibold tracking-wider text-[#0F5132] uppercase">
            {t.districtsSection.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#11181C]">
            {t.districtsSection.title} {lang === 'ar' ? currentCity.nameAr : currentCity.nameEn}
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563]">
            {lang === 'ar' ? currentCity.coverageNoteAr : currentCity.coverageNoteEn}
          </p>
        </div>

        {/* Districts Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {currentCity.districts.map((district) => {
            const isSelected = selectedDistrictId === district.id;

            return (
              <button
                key={district.id}
                type="button"
                onClick={() => onSelectDistrict(district.id)}
                className={`p-4 rounded-xl text-start transition-all border flex flex-col justify-between gap-3 group relative cursor-pointer ${
                  isSelected
                    ? 'border-[#0F5132] bg-[#EDF4F0] shadow-xs'
                    : 'border-[#E6E3DC] bg-white hover:border-[#D1CCC1] hover:bg-[#FAFAF8]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-medium text-[#6B7280]">
                      {lang === 'ar' ? district.zoneAr : district.zone}
                    </span>
                    <ArrowUpRight className={`w-3.5 h-3.5 text-[#6B7280] group-hover:text-[#0F5132] transition-colors ${lang === 'ar' ? 'rotate-270' : ''}`} />
                  </div>

                  <h3 className="text-base font-bold text-[#11181C] group-hover:text-[#0F5132] transition-colors">
                    {lang === 'ar' ? district.nameAr : district.nameEn}
                  </h3>
                </div>

                <div className="pt-2 border-t border-[#E6E3DC] flex items-center justify-between text-xs text-[#4B5563]">
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-[#0F5132]" />
                    <span className="tabular-nums font-semibold">{district.activePros}</span>
                    <span className="text-[11px] text-[#6B7280]">
                      {lang === 'ar' ? 'فني' : 'pros'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-[11px] text-[#6B7280]">
                    <Clock className="w-3 h-3 text-[#6B7280]" />
                    <span className="tabular-nums font-medium">~{district.avgArrivalMinutes}</span>
                    <span>{t.servicesSection.mins}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom helper info */}
        <div className="mt-8 p-4 rounded-xl bg-[#F3F2EE] border border-[#E6E3DC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#4B5563]">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#0F5132] shrink-0" />
            <span>
              {lang === 'ar'
                ? `تغطي أساطيل دار سيرف أيضاً الضواحي والمجمعات السكنية المحيطة بـ ${currentCity.nameAr}.`
                : `DarServe mobile service vans also service residential compounds and suburbs around ${currentCity.nameEn}.`}
            </span>
          </div>
          {selectedDistrictId && (
            <button
              type="button"
              onClick={() => onSelectDistrict('')}
              className="text-xs font-semibold text-[#0F5132] hover:underline shrink-0 cursor-pointer"
            >
              {lang === 'ar' ? 'إظهار كافة الأحياء' : 'Show All Districts'}
            </button>
          )}
        </div>

      </div>
    </section>
  );
};
