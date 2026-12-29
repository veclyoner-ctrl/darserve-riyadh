import React, { useState } from 'react';
import { Language, SaudiCityInfo, DistrictInfo, ServiceItem, Professional, Booking } from '../types';
import { translations } from '../data/translations';
import { Zap, Clock, ShieldCheck, Star, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

interface InstantMatchSectionProps {
  lang: Language;
  currentCity: SaudiCityInfo;
  services: ServiceItem[];
  professionals: Professional[];
  onInstantMatchBook: (booking: Booking) => void;
}

export const InstantMatchSection: React.FC<InstantMatchSectionProps> = ({
  lang,
  currentCity,
  services,
  professionals,
  onInstantMatchBook,
}) => {
  const t = translations[lang];

  const [problemText, setProblemText] = useState('');
  const [selectedDistrictId, setSelectedDistrictId] = useState(
    currentCity.districts[0]?.id || ''
  );
  const [selectedTiming, setSelectedTiming] = useState('asap');
  const [isMatching, setIsMatching] = useState(false);
  const [matchedResult, setMatchedResult] = useState<{
    service: ServiceItem;
    pro: Professional;
    basePrice: number;
    vat: number;
    total: number;
  } | null>(null);

  // Quick prompt suggestions
  const quickIssues = [
    { text: t.instantMatch.issueAcWarm, cat: 'ac' },
    { text: t.instantMatch.issueLeak, cat: 'plumbing' },
    { text: t.instantMatch.issueBreaker, cat: 'electrical' },
    { text: t.instantMatch.issueDeepClean, cat: 'deep_cleaning' },
  ];

  const handleStartMatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!problemText.trim()) return;

    setIsMatching(true);

    setTimeout(() => {
      // Determine service
      let matchedCategory = 'ac';
      const q = problemText.toLowerCase();
      if (q.includes('leak') || q.includes('water') || q.includes('ماء') || q.includes('تسريب') || q.includes('سباك')) {
        matchedCategory = 'plumbing';
      } else if (q.includes('clean') || q.includes('dust') || q.includes('نظافة') || q.includes('غبار') || q.includes('فيلا')) {
        matchedCategory = 'cleaning';
      } else if (q.includes('electric') || q.includes('breaker') || q.includes('كهرباء') || q.includes('قاطع')) {
        matchedCategory = 'electrical';
      }

      const srv = services.find((s) => s.category === matchedCategory) || services[0];
      const pro = professionals.find((p) => p.category === srv.category) || professionals[0];

      const base = srv.basePrice + (selectedTiming === 'asap' ? 30 : 0);
      const vat = Number((base * 0.15).toFixed(2));
      const total = Number((base + vat).toFixed(2));

      setMatchedResult({
        service: srv,
        pro,
        basePrice: base,
        vat,
        total,
      });
      setIsMatching(false);
    }, 700);
  };

  const handleConfirmMatch = () => {
    if (!matchedResult) return;
    const refId = `DSR-${Math.floor(10000 + Math.random() * 90000)}`;

    const districtObj = currentCity.districts.find((d) => d.id === selectedDistrictId);
    const distName = districtObj ? (lang === 'ar' ? districtObj.nameAr : districtObj.nameEn) : currentCity.nameEn;

    const newBooking: Booking = {
      id: refId,
      serviceId: matchedResult.service.id,
      serviceName: lang === 'ar' ? matchedResult.service.nameAr : matchedResult.service.nameEn,
      category: matchedResult.service.category,
      professionalId: matchedResult.pro.id,
      professionalName: lang === 'ar' ? matchedResult.pro.nameAr : matchedResult.pro.nameEn,
      date: new Date().toISOString().split('T')[0],
      timeSlot: selectedTiming === 'asap' ? 'Immediate Urgent Dispatch (< 45 min)' : 'Morning (09:00 - 12:00)',
      customerName: 'Sultan Al-Otaibi',
      customerPhone: '+966 50 491 8234',
      cityId: currentCity.id,
      district: distName,
      address: `${distName}, ${currentCity.nameEn}`,
      notes: problemText,
      basePrice: matchedResult.basePrice,
      addonPrice: 0,
      discountAmount: 0,
      vatAmount: matchedResult.vat,
      totalPrice: matchedResult.total,
      paymentMethod: 'apple_pay',
      status: 'confirmed',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      isEmergency: selectedTiming === 'asap',
      reviewed: false,
    };

    onInstantMatchBook(newBooking);
    setMatchedResult(null);
    setProblemText('');
  };

  return (
    <section id="instant-match" className="py-16 lg:py-20 border-b border-[#E6E3DC] bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#0F5132] bg-[#EDF4F0] mb-1">
            <Zap className="w-3.5 h-3.5 fill-[#0F5132]" />
            <span>{t.instantMatch.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#11181C]">
            {t.instantMatch.title}
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563]">
            {t.instantMatch.subtitle}
          </p>
        </div>

        {/* Form Container */}
        <div className="max-w-3xl mx-auto bg-[#FAFAF8] rounded-2xl border border-[#E6E3DC] p-6 sm:p-8 shadow-xs">
          <form onSubmit={handleStartMatch} className="space-y-5">
            
            {/* Problem text area */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#11181C] block">
                {lang === 'ar' ? 'صف العطل أو الخدمة المطلوبة:' : 'Describe your problem in plain words:'}
              </label>
              <textarea
                required
                rows={3}
                value={problemText}
                onChange={(e) => setProblemText(e.target.value)}
                placeholder={t.instantMatch.describePlaceholder}
                className="w-full p-3.5 text-xs sm:text-sm text-[#11181C] bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
              />
            </div>

            {/* Quick chips */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold text-[#6B7280]">
                {t.instantMatch.suggestedIssues}
              </span>
              {quickIssues.map((qi, idx) => (
                <button
                  type="button"
                  key={idx}
                  onClick={() => setProblemText(qi.text)}
                  className="px-2.5 py-1 text-xs font-medium text-[#4B5563] bg-white border border-[#E6E3DC] hover:border-[#0F5132] hover:text-[#0F5132] rounded-lg transition-colors cursor-pointer"
                >
                  {qi.text}
                </button>
              ))}
            </div>

            {/* District & Timing Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {/* District */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#4B5563]">
                  {t.instantMatch.selectDistrict} ({lang === 'ar' ? currentCity.nameAr : currentCity.nameEn})
                </label>
                <select
                  value={selectedDistrictId}
                  onChange={(e) => setSelectedDistrictId(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs sm:text-sm bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132] cursor-pointer"
                >
                  {currentCity.districts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {lang === 'ar' ? d.nameAr : d.nameEn} (~{d.avgArrivalMinutes} {t.servicesSection.mins})
                    </option>
                  ))}
                </select>
              </div>

              {/* Timing */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#4B5563]">
                  {t.instantMatch.whenNeeded}
                </label>
                <select
                  value={selectedTiming}
                  onChange={(e) => setSelectedTiming(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs sm:text-sm bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132] cursor-pointer"
                >
                  <option value="asap">{t.instantMatch.asap45}</option>
                  <option value="morning">{t.instantMatch.todayMorning}</option>
                  <option value="afternoon">{t.instantMatch.todayAfternoon}</option>
                  <option value="tomorrow">{t.instantMatch.tomorrow}</option>
                </select>
              </div>
            </div>

            {/* Match CTA button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isMatching || !problemText.trim()}
                className="w-full py-3.5 px-4 text-xs sm:text-sm font-bold text-white bg-[#0F5132] hover:bg-[#0B3D26] disabled:opacity-50 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                {isMatching ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>{t.instantMatch.matchingOverlayTitle}</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 fill-white" />
                    <span>{t.instantMatch.matchNowBtn}</span>
                    <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Matched Result Card */}
          {matchedResult && (
            <div className="mt-6 p-5 bg-white rounded-xl border border-[#0F5132] shadow-sm animate-fade-up space-y-4">
              <div className="flex items-center justify-between border-b border-[#E6E3DC] pb-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0F5132]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{t.instantMatch.matchedSuccessTitle}</span>
                </div>
                <div className="text-end">
                  <span className="text-[11px] text-[#6B7280] me-1">{t.instantMatch.estimatedCostLabel}:</span>
                  <span className="text-base font-bold text-[#11181C] tabular-nums">
                    {matchedResult.total} {t.servicesSection.sar}
                  </span>
                </div>
              </div>

              {/* Matched Pro & Service breakdown */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={matchedResult.pro.avatar}
                    alt={matchedResult.pro.nameEn}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover border border-[#E6E3DC]"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-[#11181C]">
                      {lang === 'ar' ? matchedResult.pro.nameAr : matchedResult.pro.nameEn}
                    </h4>
                    <span className="text-xs text-[#0F5132] font-semibold flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span className="tabular-nums">{matchedResult.pro.rating}</span>
                      <span className="text-[11px] text-[#6B7280]">({matchedResult.pro.jobsCompleted} {t.prosSection.jobs})</span>
                    </span>
                  </div>
                </div>

                <div className="text-end text-xs text-[#4B5563]">
                  <span className="block font-bold text-[#11181C]">
                    {lang === 'ar' ? matchedResult.service.nameAr : matchedResult.service.nameEn}
                  </span>
                  <span className="text-[11px] text-[#6B7280]">
                    {t.hero.warrantyTag}
                  </span>
                </div>
              </div>

              {/* Confirm CTA */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleConfirmMatch}
                  className="w-full py-3 px-4 text-xs sm:text-sm font-bold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-xl transition-colors shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t.instantMatch.confirmMatchBtn}</span>
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
