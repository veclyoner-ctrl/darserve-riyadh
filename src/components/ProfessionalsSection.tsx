import React, { useState, useMemo } from 'react';
import { Language, Professional, ServiceCategory } from '../types';
import { translations } from '../data/translations';
import { Star, ShieldCheck, CheckCircle2, Calendar, MessageSquare, Award } from 'lucide-react';

interface ProfessionalsSectionProps {
  lang: Language;
  professionals: Professional[];
  selectedCategory: ServiceCategory;
  selectedDistrictId: string;
  onSelectProForBooking: (pro: Professional) => void;
  onViewProDetails: (pro: Professional) => void;
}

export const ProfessionalsSection: React.FC<ProfessionalsSectionProps> = ({
  lang,
  professionals,
  selectedCategory,
  selectedDistrictId,
  onSelectProForBooking,
  onViewProDetails,
}) => {
  const t = translations[lang];
  const [filterMode, setFilterMode] = useState<'all' | 'today' | 'weekend' | 'topRated'>('all');

  const filteredPros = useMemo(() => {
    return professionals.filter((pro) => {
      // Category match
      if (selectedCategory !== 'all' && selectedCategory !== 'emergency') {
        if (pro.category !== selectedCategory) return false;
      }
      // District match if one is actively selected
      if (selectedDistrictId) {
        if (!pro.districtsCovered.includes(selectedDistrictId)) return false;
      }
      // Quick filters
      if (filterMode === 'today' && !pro.availableToday) return false;
      if (filterMode === 'weekend' && !pro.availableWeekend) return false;
      if (filterMode === 'topRated' && pro.rating < 4.94) return false;
      return true;
    });
  }, [professionals, selectedCategory, selectedDistrictId, filterMode]);

  return (
    <section id="professionals" className="py-16 lg:py-24 border-b border-[#E6E3DC] bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-[#0F5132] uppercase">
              {t.prosSection.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#11181C]">
              {t.prosSection.title}
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563]">
              {t.prosSection.subtitle}
            </p>
          </div>

          {/* Filter segment tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-white border border-[#E6E3DC] rounded-xl self-start md:self-auto overflow-x-auto no-scrollbar">
            <button
              onClick={() => setFilterMode('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                filterMode === 'all'
                  ? 'bg-[#0F5132] text-white shadow-xs'
                  : 'text-[#4B5563] hover:text-[#11181C]'
              }`}
            >
              {t.prosSection.filterAll}
            </button>
            <button
              onClick={() => setFilterMode('today')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                filterMode === 'today'
                  ? 'bg-[#0F5132] text-white shadow-xs'
                  : 'text-[#4B5563] hover:text-[#11181C]'
              }`}
            >
              {t.prosSection.filterAvailableToday}
            </button>
            <button
              onClick={() => setFilterMode('weekend')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                filterMode === 'weekend'
                  ? 'bg-[#0F5132] text-white shadow-xs'
                  : 'text-[#4B5563] hover:text-[#11181C]'
              }`}
            >
              {t.prosSection.filterWeekend}
            </button>
            <button
              onClick={() => setFilterMode('topRated')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                filterMode === 'topRated'
                  ? 'bg-[#0F5132] text-white shadow-xs'
                  : 'text-[#4B5563] hover:text-[#11181C]'
              }`}
            >
              {t.prosSection.filterHighRating}
            </button>
          </div>
        </div>

        {/* Pros Grid */}
        {filteredPros.length === 0 ? (
          <div className="text-center py-16 px-4 bg-white rounded-xl border border-[#E6E3DC]">
            <p className="text-sm font-medium text-[#4B5563] mb-3">
              {t.prosSection.noProsFound}
            </p>
            <button
              onClick={() => setFilterMode('all')}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0F5132] rounded-lg"
            >
              {t.servicesSection.clearFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredPros.map((pro) => (
              <div
                key={pro.id}
                className="bg-white border border-[#E6E3DC] rounded-xl overflow-hidden hover:border-[#D1CCC1] transition-all hover:shadow-xs flex flex-col justify-between"
              >
                <div className="p-5 space-y-4">
                  {/* Avatar & Badges */}
                  <div className="flex items-start gap-3">
                    <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-[#F3F2EE] border border-[#E6E3DC] shrink-0">
                      <img
                        src={pro.avatar}
                        alt={lang === 'ar' ? pro.nameAr : pro.nameEn}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="space-y-1 flex-1 min-w-0">
                      <div className="flex items-center gap-1 text-[#0F5132] text-xs font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{t.prosSection.verifiedBadge}</span>
                      </div>
                      
                      <h3 className="text-base font-bold text-[#11181C] truncate">
                        {lang === 'ar' ? pro.nameAr : pro.nameEn}
                      </h3>

                      <p className="text-xs text-[#4B5563] line-clamp-1">
                        {lang === 'ar' ? pro.titleAr : pro.titleEn}
                      </p>
                    </div>
                  </div>

                  {/* Rating & Stats Strip */}
                  <div className="py-2.5 px-3 bg-[#FAFAF8] rounded-lg border border-[#E6E3DC] flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1 font-bold text-[#11181C]">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      <span className="tabular-nums">{pro.rating}</span>
                      <span className="text-[11px] font-normal text-[#6B7280]">
                        ({pro.reviewCount})
                      </span>
                    </div>

                    <div className="text-[11px] text-[#4B5563]">
                      <span className="font-semibold tabular-nums text-[#11181C]">{pro.jobsCompleted}</span>{' '}
                      {t.prosSection.jobs}
                    </div>
                  </div>

                  {/* Skills / Bio snippet */}
                  <div className="space-y-1.5 text-xs text-[#4B5563]">
                    <div className="flex items-center gap-1 text-[#6B7280] text-[11px]">
                      <span>{t.prosSection.speaks}</span>
                      <span className="font-medium text-[#11181C]">
                        {pro.languages.join(', ')}
                      </span>
                    </div>

                    <p className="line-clamp-2 text-xs leading-relaxed">
                      {lang === 'ar' ? pro.bioAr : pro.bioEn}
                    </p>
                  </div>

                  {/* Pricing line */}
                  <div className="pt-2 border-t border-[#E6E3DC] flex items-baseline justify-between">
                    <span className="text-[11px] text-[#6B7280]">
                      {pro.yearsExperience} {t.prosSection.experience}
                    </span>
                    <div className="text-end">
                      <span className="text-sm font-bold text-[#11181C] tabular-nums">
                        {pro.hourlyRate} {t.servicesSection.sar}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="p-4 pt-0 grid grid-cols-2 gap-2 border-t border-[#E6E3DC]/60 pt-3">
                  <button
                    onClick={() => onViewProDetails(pro)}
                    className="py-2 px-2.5 text-xs font-semibold text-[#11181C] bg-white hover:bg-[#F3F2EE] border border-[#E6E3DC] rounded-lg transition-colors text-center"
                  >
                    {t.prosSection.viewProfile}
                  </button>
                  <button
                    onClick={() => onSelectProForBooking(pro)}
                    className="py-2 px-2.5 text-xs font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-lg transition-colors text-center shadow-xs"
                  >
                    {t.prosSection.bookPro}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
