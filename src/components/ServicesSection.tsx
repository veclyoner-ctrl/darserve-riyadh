import React, { useState, useMemo } from 'react';
import { Language, ServiceCategory, ServiceItem } from '../types';
import { translations } from '../data/translations';
import { Clock, Check, ArrowRight, Sparkles, Filter, X } from 'lucide-react';

interface ServicesSectionProps {
  lang: Language;
  services: ServiceItem[];
  selectedCategory: ServiceCategory;
  onSelectCategory: (cat: ServiceCategory) => void;
  searchFilter: string;
  onClearSearch: () => void;
  onBookService: (service: ServiceItem) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  services,
  selectedCategory,
  onSelectCategory,
  searchFilter,
  onClearSearch,
  onBookService,
}) => {
  const t = translations[lang];
  const [sortBy, setSortBy] = useState<'default' | 'priceAsc' | 'priceDesc' | 'duration'>('default');

  const categories: { id: ServiceCategory; label: string }[] = [
    { id: 'all', label: t.categories.all },
    { id: 'ac', label: t.categories.ac },
    { id: 'cleaning', label: t.categories.cleaning },
    { id: 'deep_cleaning', label: t.categories.deep_cleaning },
    { id: 'plumbing', label: t.categories.plumbing },
    { id: 'electrical', label: t.categories.electrical },
    { id: 'emergency', label: t.categories.emergency },
  ];

  const filteredServices = useMemo(() => {
    return services
      .filter((s) => {
        // Category filter
        if (selectedCategory !== 'all' && s.category !== selectedCategory) {
          return false;
        }
        // Keyword filter
        if (searchFilter.trim()) {
          const q = searchFilter.toLowerCase();
          const matchName =
            s.nameEn.toLowerCase().includes(q) || s.nameAr.toLowerCase().includes(q);
          const matchDesc =
            s.descriptionEn.toLowerCase().includes(q) || s.descriptionAr.toLowerCase().includes(q);
          return matchName || matchDesc;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'priceAsc') return a.basePrice - b.basePrice;
        if (sortBy === 'priceDesc') return b.basePrice - a.basePrice;
        if (sortBy === 'duration') return a.durationMinutes - b.durationMinutes;
        return 0;
      });
  }, [services, selectedCategory, searchFilter, sortBy]);

  return (
    <section id="services" className="py-16 lg:py-24 border-b border-[#E6E3DC] bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-semibold tracking-wider text-[#0F5132] uppercase">
              {t.servicesSection.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#11181C]">
              {t.servicesSection.title}
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563]">
              {t.servicesSection.subtitle}
            </p>
          </div>

          {/* Sort Control */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-medium text-[#6B7280]">
              {t.servicesSection.filterSort}:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-1.5 text-xs font-medium text-[#11181C] bg-white border border-[#E6E3DC] rounded-lg focus:outline-none focus:border-[#0F5132]"
            >
              <option value="default">{t.categories.all}</option>
              <option value="priceAsc">{t.servicesSection.sortPriceAsc}</option>
              <option value="priceDesc">{t.servicesSection.sortPriceDesc}</option>
              <option value="duration">{t.servicesSection.sortDuration}</option>
            </select>
          </div>
        </div>

        {/* Category Tabs (Segmented Button Controls) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-8 no-scrollbar">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap transition-colors shrink-0 ${
                  isActive
                    ? 'bg-[#0F5132] text-white shadow-xs'
                    : 'bg-white text-[#4B5563] border border-[#E6E3DC] hover:text-[#11181C] hover:bg-[#F3F2EE]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Active search filter indicator */}
        {searchFilter && (
          <div className="flex items-center justify-between p-3 mb-6 bg-[#EDF4F0] border border-[#C6DFD2] rounded-lg text-xs text-[#0F5132]">
            <span>
              {lang === 'ar' ? `نتائج البحث عن: "${searchFilter}"` : `Showing search results for: "${searchFilter}"`}
            </span>
            <button
              onClick={onClearSearch}
              className="flex items-center gap-1 font-semibold hover:underline"
            >
              <X className="w-3.5 h-3.5" />
              <span>{t.servicesSection.clearFilters}</span>
            </button>
          </div>
        )}

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 px-4 bg-white rounded-xl border border-[#E6E3DC]">
            <p className="text-sm font-medium text-[#4B5563] mb-3">
              {t.servicesSection.noServicesFound}
            </p>
            <button
              onClick={() => {
                onSelectCategory('all');
                onClearSearch();
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0F5132] rounded-lg"
            >
              {t.servicesSection.clearFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => (
              <div
                key={service.id}
                className="group flex flex-col bg-white border border-[#E6E3DC] rounded-xl overflow-hidden hover:border-[#D1CCC1] transition-all hover:shadow-sm"
              >
                {/* Service Card Image */}
                <div className="relative aspect-16/10 overflow-hidden bg-[#F3F2EE]">
                  <img
                    src={service.image}
                    alt={lang === 'ar' ? service.nameAr : service.nameEn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  {service.popular && (
                    <div className="absolute top-3 start-3 px-2.5 py-1 text-[11px] font-semibold text-[#0F5132] bg-white/95 backdrop-blur-xs rounded-md shadow-xs flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-[#0F5132]" />
                      <span>{lang === 'ar' ? 'الأكثر طلباً' : 'Most Popular'}</span>
                    </div>
                  )}
                  {service.emergencyAvailable && (
                    <div className="absolute top-3 end-3 px-2 py-0.5 text-[10px] font-bold text-[#9B2C2C] bg-[#FEF2F2]/95 backdrop-blur-xs rounded-md border border-[#FECACA]">
                      {lang === 'ar' ? 'طوارئ 24/7' : '24/7 Emergency'}
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="text-base font-bold text-[#11181C] group-hover:text-[#0F5132] transition-colors leading-snug">
                        {lang === 'ar' ? service.nameAr : service.nameEn}
                      </h3>
                    </div>

                    <p className="text-xs text-[#4B5563] leading-relaxed line-clamp-2">
                      {lang === 'ar' ? service.descriptionAr : service.descriptionEn}
                    </p>

                    {/* Meta info: duration & starting price */}
                    <div className="pt-2 flex items-center justify-between text-xs text-[#6B7280] border-t border-[#E6E3DC]">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#0F5132]" />
                        <span>
                          {service.durationMinutes} {t.servicesSection.mins}
                        </span>
                      </div>
                      <div className="text-end">
                        <span className="text-[11px] text-[#6B7280] me-1">
                          {t.servicesSection.startingFrom}
                        </span>
                        <span className="text-base font-bold text-[#11181C] tabular-nums">
                          {service.basePrice} {t.servicesSection.sar}
                        </span>
                      </div>
                    </div>

                    {/* Features preview */}
                    <div className="pt-2 space-y-1.5">
                      {(lang === 'ar' ? service.featuresAr : service.featuresEn).slice(0, 3).map((feat, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-xs text-[#4B5563]">
                          <Check className="w-3.5 h-3.5 text-[#0F5132] shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Booking Action */}
                  <div className="pt-2">
                    <button
                      onClick={() => onBookService(service)}
                      className="w-full py-2.5 px-3 text-xs sm:text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <span>{t.servicesSection.bookService}</span>
                      <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                    </button>
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
