import React from 'react';
import { Language, Professional, SaudiCityInfo, DistrictInfo } from '../types';
import { translations } from '../data/translations';
import { Star, ShieldCheck, Heart, Users, ArrowRight } from 'lucide-react';

interface NeighborhoodFavoritesProps {
  lang: Language;
  currentCity: SaudiCityInfo;
  activeDistrictId: string;
  professionals: Professional[];
  favorites: string[]; // pro IDs
  onToggleFavorite: (id: string) => void;
  onBookPro: (pro: Professional) => void;
  onViewPro: (pro: Professional) => void;
}

export const NeighborhoodFavoritesSection: React.FC<NeighborhoodFavoritesProps> = ({
  lang,
  currentCity,
  activeDistrictId,
  professionals,
  favorites,
  onToggleFavorite,
  onBookPro,
  onViewPro,
}) => {
  const t = translations[lang];

  const currentDistrict = currentCity.districts.find((d) => d.id === activeDistrictId) || currentCity.districts[0];
  const distName = currentDistrict ? (lang === 'ar' ? currentDistrict.nameAr : currentDistrict.nameEn) : currentCity.nameEn;
  const distId = currentDistrict ? currentDistrict.id : 'hittin';

  // Filter or score pros for this district
  const neighborhoodPros = [...professionals].sort((a, b) => {
    const aCount = a.neighborsHiredCount?.[distId] || a.jobsCompleted;
    const bCount = b.neighborsHiredCount?.[distId] || b.jobsCompleted;
    return bCount - aCount;
  });

  return (
    <section className="py-16 lg:py-20 border-b border-[#E6E3DC] bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#0F5132] bg-[#EDF4F0]">
              <Users className="w-3.5 h-3.5" />
              <span>{t.neighborhoodFavorites.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#11181C]">
              {t.neighborhoodFavorites.title} {distName} ({lang === 'ar' ? currentCity.nameAr : currentCity.nameEn})
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563]">
              {t.neighborhoodFavorites.subtitle}
            </p>
          </div>
        </div>

        {/* Neighborhood pros cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {neighborhoodPros.map((pro) => {
            const isFav = favorites.includes(pro.id);
            const neighborCount = pro.neighborsHiredCount?.[distId] || Math.round(pro.jobsCompleted * 0.12);

            return (
              <div
                key={pro.id}
                className="bg-white rounded-2xl border border-[#E6E3DC] hover:border-[#D1CCC1] transition-all p-5 flex flex-col justify-between space-y-4 shadow-2xs relative"
              >
                {/* Heart Favorite Toggle Button */}
                <button
                  type="button"
                  onClick={() => onToggleFavorite(pro.id)}
                  className="absolute top-4 end-4 p-1.5 rounded-full bg-white/90 border border-[#E6E3DC] hover:bg-rose-50 hover:border-rose-200 transition-colors cursor-pointer"
                  title="Favorite Specialist"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isFav ? 'fill-rose-500 text-rose-500' : 'text-[#6B7280]'
                    }`}
                  />
                </button>

                <div className="space-y-3.5">
                  <div className="flex items-center gap-3">
                    <img
                      src={pro.avatar}
                      alt={pro.nameEn}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-xl object-cover border border-[#E6E3DC]"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-[#11181C]">
                        {lang === 'ar' ? pro.nameAr : pro.nameEn}
                      </h4>
                      <span className="text-xs text-[#0F5132] font-semibold flex items-center gap-1 mt-0.5">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        <span className="tabular-nums">{pro.rating}</span>
                        <span className="text-[11px] text-[#6B7280]">({pro.reviewCount})</span>
                      </span>
                    </div>
                  </div>

                  {/* Community Proof Strip */}
                  <div className="p-2.5 bg-[#EDF4F0] rounded-xl text-xs font-semibold text-[#0F5132] flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>
                      {t.neighborhoodFavorites.hiredByNeighbors.replace('{count}', String(neighborCount))} {distName}
                    </span>
                  </div>

                  <p className="text-xs text-[#4B5563] line-clamp-2 leading-relaxed">
                    {lang === 'ar' ? pro.bioAr : pro.bioEn}
                  </p>

                  <div className="pt-2 border-t border-[#E6E3DC] flex items-baseline justify-between text-xs">
                    <span className="text-[11px] text-[#6B7280]">
                      {pro.yearsExperience} {t.prosSection.experience}
                    </span>
                    <span className="font-bold text-[#11181C] tabular-nums">
                      {pro.hourlyRate} {t.servicesSection.sar}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E6E3DC] grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => onViewPro(pro)}
                    className="py-2 text-xs font-semibold text-[#11181C] bg-white border border-[#E6E3DC] hover:bg-[#F3F2EE] rounded-lg transition-colors text-center cursor-pointer"
                  >
                    {t.prosSection.viewProfile}
                  </button>
                  <button
                    type="button"
                    onClick={() => onBookPro(pro)}
                    className="py-2 text-xs font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-lg transition-colors text-center shadow-xs cursor-pointer"
                  >
                    {t.prosSection.bookPro}
                  </button>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
