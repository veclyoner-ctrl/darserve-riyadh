import React from 'react';
import { Language, SaudiCityId, SaudiCityInfo } from '../types';
import { translations } from '../data/translations';
import { SAUDI_CITIES } from '../data/mockData';
import { X, MapPin, Check, Users, Clock } from 'lucide-react';

interface CitySelectorModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  selectedCityId: SaudiCityId;
  onSelectCity: (cityId: SaudiCityId) => void;
}

export const CitySelectorModal: React.FC<CitySelectorModalProps> = ({
  lang,
  isOpen,
  onClose,
  selectedCityId,
  onSelectCity,
}) => {
  if (!isOpen) return null;
  const t = translations[lang];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-[#E6E3DC] overflow-hidden animate-modal-in p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-[#E6E3DC] pb-3">
          <div>
            <span className="text-[11px] font-bold text-[#0F5132] uppercase tracking-wider">
              {t.citySelector.allCities}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-[#11181C]">
              {t.citySelector.switchCity}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#6B7280] hover:text-[#11181C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {SAUDI_CITIES.map((city) => {
            const isSelected = selectedCityId === city.id;

            return (
              <button
                key={city.id}
                type="button"
                onClick={() => {
                  onSelectCity(city.id);
                  onClose();
                }}
                className={`p-4 rounded-xl border text-start transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                  isSelected
                    ? 'border-[#0F5132] bg-[#EDF4F0] ring-1 ring-[#0F5132]'
                    : 'border-[#E6E3DC] bg-white hover:border-[#D1CCC1] hover:bg-[#FAFAF8]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-[#6B7280]">
                      {lang === 'ar' ? city.regionAr : city.regionEn}
                    </span>
                    {isSelected && (
                      <span className="text-xs font-bold text-[#0F5132] flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>{lang === 'ar' ? 'المدينة النشطة' : 'Active'}</span>
                      </span>
                    )}
                  </div>
                  <h4 className="text-base font-bold text-[#11181C]">
                    {lang === 'ar' ? city.nameAr : city.nameEn}
                  </h4>
                  <p className="text-xs text-[#4B5563] mt-1 line-clamp-2">
                    {lang === 'ar' ? city.coverageNoteAr : city.coverageNoteEn}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E6E3DC] flex items-center justify-between text-xs text-[#4B5563]">
                  <div className="flex items-center gap-1 text-[11px]">
                    <Users className="w-3.5 h-3.5 text-[#0F5132]" />
                    <span className="font-semibold tabular-nums">{city.activeProsCount}</span>
                    <span>{lang === 'ar' ? 'فني' : 'pros'}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-[#6B7280]">
                    <Clock className="w-3 h-3" />
                    <span>~{city.avgArrivalMins} {t.servicesSection.mins}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
};
