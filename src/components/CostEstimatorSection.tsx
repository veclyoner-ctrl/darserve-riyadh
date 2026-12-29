import React, { useState } from 'react';
import { Language, ServiceItem, ProjectGuide, ServiceCategory } from '../types';
import { translations } from '../data/translations';
import { PROJECT_GUIDES } from '../data/mockData';
import { Calculator, ArrowRight, BookOpen, Check, X, ShieldCheck, Clock } from 'lucide-react';

interface CostEstimatorSectionProps {
  lang: Language;
  services: ServiceItem[];
  onBookWithEstimate: (service: ServiceItem, unitCount: number, isEmergency: boolean) => void;
}

export const CostEstimatorSection: React.FC<CostEstimatorSectionProps> = ({
  lang,
  services,
  onBookWithEstimate,
}) => {
  const t = translations[lang];

  const [selectedServiceId, setSelectedServiceId] = useState<string>(services[0]?.id || 'ac-tuneup');
  const [homeSize, setHomeSize] = useState<'aptSmall' | 'aptLarge' | 'villa' | 'estate'>('aptLarge');
  const [unitCount, setUnitCount] = useState<number>(3);
  const [urgency, setUrgency] = useState<'standard' | 'sameDay' | 'emergency'>('standard');
  const [activeGuide, setActiveGuide] = useState<ProjectGuide | null>(null);

  const currentService = services.find((s) => s.id === selectedServiceId) || services[0];

  // Dynamic cost calculation formula
  const baseRate = currentService.basePrice;
  const sizeMultiplier = homeSize === 'aptSmall' ? 1.0 : homeSize === 'aptLarge' ? 1.25 : homeSize === 'villa' ? 1.6 : 2.2;
  const unitAddon = Math.max(0, unitCount - 1) * 60;
  const urgencyFee = urgency === 'sameDay' ? 30 : urgency === 'emergency' ? 70 : 0;

  const rawLow = Math.round((baseRate * sizeMultiplier + unitAddon + urgencyFee) * 0.95);
  const rawHigh = Math.round((baseRate * sizeMultiplier + unitAddon + urgencyFee) * 1.15);

  const vatLow = Number((rawLow * 0.15).toFixed(1));
  const vatHigh = Number((rawHigh * 0.15).toFixed(1));

  const totalLow = Math.round(rawLow + vatLow);
  const totalHigh = Math.round(rawHigh + vatHigh);

  return (
    <section id="estimator" className="py-16 lg:py-24 border-b border-[#E6E3DC] bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#0F5132] bg-[#EDF4F0] mb-1">
            <Calculator className="w-3.5 h-3.5" />
            <span>{t.estimator.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#11181C]">
            {t.estimator.title}
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563]">
            {t.estimator.subtitle}
          </p>
        </div>

        {/* 2-Column Split: Estimator on left, Guides on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive Calculator */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E6E3DC] p-6 sm:p-8 space-y-6 shadow-xs">
            
            {/* Service Type */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#11181C]">
                {t.estimator.selectService}
              </label>
              <select
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
                className="w-full px-3 py-2.5 text-xs sm:text-sm bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132] cursor-pointer"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {lang === 'ar' ? s.nameAr : s.nameEn} ({s.basePrice} {t.servicesSection.sar})
                  </option>
                ))}
              </select>
            </div>

            {/* Property Size */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#11181C]">
                {t.estimator.homeSize}
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {[
                  { id: 'aptSmall', label: t.estimator.sizeAptSmall },
                  { id: 'aptLarge', label: t.estimator.sizeAptLarge },
                  { id: 'villa', label: t.estimator.sizeVilla },
                  { id: 'estate', label: t.estimator.sizeVillaLarge },
                ].map((sz) => (
                  <button
                    key={sz.id}
                    type="button"
                    onClick={() => setHomeSize(sz.id as any)}
                    className={`p-3 rounded-xl border text-start transition-all cursor-pointer ${
                      homeSize === sz.id
                        ? 'border-[#0F5132] bg-[#EDF4F0] font-semibold text-[#0F5132]'
                        : 'border-[#E6E3DC] bg-white text-[#4B5563] hover:bg-[#FAFAF8]'
                    }`}
                  >
                    {sz.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Unit Count Counter */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-[#11181C]">
                  {t.estimator.unitsCount}
                </label>
                <span className="text-xs font-bold text-[#0F5132] tabular-nums">
                  {unitCount} {lang === 'ar' ? 'وحدات' : 'units'}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={unitCount}
                onChange={(e) => setUnitCount(parseInt(e.target.value))}
                className="w-full accent-[#0F5132] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#6B7280]">
                <span>1 unit</span>
                <span>5 units</span>
                <span>10 units</span>
              </div>
            </div>

            {/* Urgency */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#11181C]">
                {t.estimator.urgency}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                {[
                  { id: 'standard', label: t.estimator.urgencyStandard },
                  { id: 'sameDay', label: t.estimator.urgencySameDay },
                  { id: 'emergency', label: t.estimator.urgencyEmergency },
                ].map((urg) => (
                  <button
                    key={urg.id}
                    type="button"
                    onClick={() => setUrgency(urg.id as any)}
                    className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                      urgency === urg.id
                        ? 'border-[#0F5132] bg-[#EDF4F0] font-semibold text-[#0F5132]'
                        : 'border-[#E6E3DC] bg-white text-[#4B5563] hover:bg-[#FAFAF8]'
                    }`}
                  >
                    {urg.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Live Calculation Output Card */}
            <div className="p-4 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-[#6B7280] block">
                    {t.estimator.estimatedRange}
                  </span>
                  <div className="text-2xl font-bold text-[#0F5132] tabular-nums">
                    {totalLow} - {totalHigh} {t.servicesSection.sar}
                  </div>
                </div>
                <div className="text-end text-[11px] text-[#6B7280]">
                  <span>{t.bookingModal.vat}</span>
                  <span className="block font-medium tabular-nums text-[#11181C]">
                    ~{vatLow} - {vatHigh} {t.servicesSection.sar}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#E6E3DC]">
                <button
                  type="button"
                  onClick={() => onBookWithEstimate(currentService, unitCount, urgency === 'emergency')}
                  className="w-full py-2.5 px-4 text-xs sm:text-sm font-bold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-xl transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t.estimator.bookWithEstimate}</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                </button>
              </div>
            </div>

          </div>

          {/* Right Column: Maintenance & Project Guides */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-base font-bold text-[#11181C] flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#0F5132]" />
              <span>{t.estimator.projectGuidesTitle}</span>
            </h3>

            <div className="space-y-3">
              {PROJECT_GUIDES.map((guide) => (
                <div
                  key={guide.id}
                  onClick={() => setActiveGuide(guide)}
                  className="p-4 bg-white rounded-xl border border-[#E6E3DC] hover:border-[#0F5132] transition-all cursor-pointer group space-y-2 shadow-2xs"
                >
                  <div className="flex items-center justify-between text-[11px] text-[#6B7280]">
                    <span className="font-semibold uppercase text-[#0F5132]">
                      {guide.category.toUpperCase()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{guide.readTimeMins} {t.servicesSection.mins} read</span>
                    </span>
                  </div>

                  <h4 className="text-xs sm:text-sm font-bold text-[#11181C] group-hover:text-[#0F5132] transition-colors leading-snug">
                    {lang === 'ar' ? guide.titleAr : guide.titleEn}
                  </h4>

                  <p className="text-xs text-[#4B5563] line-clamp-2 leading-relaxed">
                    {lang === 'ar' ? guide.summaryAr : guide.summaryEn}
                  </p>

                  <div className="pt-1 text-xs font-semibold text-[#0F5132] group-hover:underline flex items-center gap-1">
                    <span>{t.estimator.readGuide}</span>
                    <ArrowRight className={`w-3 h-3 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Guide Detail Modal */}
      {activeGuide && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-[#E6E3DC] overflow-hidden animate-modal-in p-6 space-y-4 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#E6E3DC] pb-3">
              <div>
                <span className="text-[11px] font-bold text-[#0F5132] uppercase tracking-wider">
                  DarServe Project Guide
                </span>
                <h3 className="text-base sm:text-lg font-bold text-[#11181C]">
                  {lang === 'ar' ? activeGuide.titleAr : activeGuide.titleEn}
                </h3>
              </div>
              <button
                onClick={() => setActiveGuide(null)}
                className="p-1 rounded-lg text-[#6B7280] hover:text-[#11181C]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs sm:text-sm text-[#4B5563] leading-relaxed">
              {lang === 'ar' ? activeGuide.summaryAr : activeGuide.summaryEn}
            </p>

            <div className="space-y-2 pt-2">
              <h5 className="text-xs font-bold text-[#11181C] uppercase tracking-wider">
                {lang === 'ar' ? 'خطوات الفحص والتنفيذ المعتمدة:' : 'Certified Action Checklist:'}
              </h5>
              <div className="space-y-2">
                {(lang === 'ar' ? activeGuide.checklistAr : activeGuide.checklistEn).map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 p-2.5 rounded-lg bg-[#FAFAF8] text-xs text-[#11181C]">
                    <Check className="w-3.5 h-3.5 text-[#0F5132] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-[#E6E3DC] flex items-center justify-end gap-2">
              <button
                onClick={() => setActiveGuide(null)}
                className="px-4 py-2 text-xs font-medium text-[#4B5563] hover:text-[#11181C]"
              >
                {t.bookingModal.doneBtn}
              </button>
              <button
                onClick={() => {
                  const s = services.find((srv) => srv.id === activeGuide.recommendedServiceId) || services[0];
                  setActiveGuide(null);
                  onBookWithEstimate(s, 2, false);
                }}
                className="px-4 py-2 text-xs font-bold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-xl shadow-xs"
              >
                {t.servicesSection.bookService}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
