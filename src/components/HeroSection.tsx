import React, { useState, useEffect, useRef } from 'react';
import { Language, ServiceCategory, SaudiCityInfo } from '../types';
import { translations } from '../data/translations';
import {
  Search,
  MapPin,
  ShieldCheck,
  Clock,
  Award,
  ArrowRight,
  Zap,
  CheckCircle2,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Star,
  Sparkles,
} from 'lucide-react';

interface HeroSectionProps {
  lang: Language;
  currentCity: SaudiCityInfo;
  onOpenCitySelector: () => void;
  onSearch: (keyword: string, districtId: string, category: ServiceCategory) => void;
  onSelectCategory: (category: ServiceCategory) => void;
  onOpenEmergency: () => void;
  onGoToInstantMatch: () => void;
  onOpenVideoTour: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  currentCity,
  onOpenCitySelector,
  onSearch,
  onSelectCategory,
  onOpenEmergency,
  onGoToInstantMatch,
  onOpenVideoTour,
}) => {
  const t = translations[lang];
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');

  // Video state
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);

  // Rotating Live Booking Ticker
  const liveTickers = [
    { name: 'Ahmed M.', district: 'Hittin', serviceEn: 'AC Tune-Up', serviceAr: 'غسيل وصيانة مكيفات', time: '2 min ago' },
    { name: 'Noura S.', district: 'Al Olaya', serviceEn: 'Villa Deep Clean', serviceAr: 'نظافة فلل عميقة', time: '4 min ago' },
    { name: 'Dr. Ziyad H.', district: 'Al Yasmin', serviceEn: 'Plumbing Leak Scan', serviceAr: 'كشف تسربات المياه', time: '6 min ago' },
    { name: 'Fahad O.', district: 'Al Malaz', serviceEn: 'Electrical Breaker Check', serviceAr: 'فحص قواطع الكهرباء', time: '8 min ago' },
  ];
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % liveTickers.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [liveTickers.length]);

  const togglePlayPause = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm, selectedDistrict, selectedCategory);
    const servicesEl = document.getElementById('services');
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentTicker = liveTickers[tickerIndex];

  return (
    <section className="relative overflow-hidden pt-8 pb-16 lg:pt-12 lg:pb-24 border-b border-[#E6E3DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Kicker & City Indicator Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0F5132] bg-[#EDF4F0] px-3 py-1.5 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#0F5132]" />
            <span>{t.hero.kicker}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenCitySelector}
              className="flex items-center gap-1.5 text-xs font-semibold text-[#11181C] bg-white hover:bg-[#F3F2EE] border border-[#E6E3DC] px-3 py-1.5 rounded-full transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5 text-[#0F5132]" />
              <span>{lang === 'ar' ? currentCity.nameAr : currentCity.nameEn}</span>
              <span className="text-[11px] text-[#0F5132] font-bold underline ms-1">{t.citySelector.switchCity}</span>
            </button>

            <button
              type="button"
              onClick={onOpenEmergency}
              className="group flex items-center gap-1.5 text-xs font-semibold text-[#9B2C2C] bg-[#FEF2F2] hover:bg-[#FEE2E2] border border-[#FECACA] px-3 py-1.5 rounded-full transition-all cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-[#9B2C2C] fill-[#9B2C2C]" />
              <span className="hidden sm:inline">{t.hero.emergencyPill}</span>
              <span className="sm:hidden">{lang === 'ar' ? 'طوارئ 24/7' : '24/7 Urgent'}</span>
              <ArrowRight className={`w-3 h-3 group-hover:translate-x-0.5 transition-transform ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {/* 2-Column Split: Headline + Search on left, Live Cinematic Video Showcase on right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#11181C] leading-[1.18] [text-wrap:balance]">
              {t.hero.title}
            </h1>

            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed max-w-2xl">
              {t.hero.subtitle}
            </p>

            {/* City Coverage Note */}
            <div className="p-3 bg-white/80 rounded-xl border border-[#E6E3DC] text-xs text-[#4B5563] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0F5132] shrink-0" />
              <span>{lang === 'ar' ? currentCity.coverageNoteAr : currentCity.coverageNoteEn}</span>
            </div>

            {/* Interactive Search Bar Box */}
            <form
              onSubmit={handleSearchSubmit}
              className="p-2 sm:p-2.5 bg-white border border-[#E6E3DC] rounded-xl shadow-sm hover:border-[#D1CCC1] transition-all"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                {/* Search Term */}
                <div className="sm:col-span-6 relative flex items-center">
                  <Search className="w-4 h-4 text-[#6B7280] absolute start-3 pointer-events-none" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder={t.hero.searchPlaceholder}
                    className="w-full ps-9 pe-3 py-2 text-sm text-[#11181C] placeholder-[#6B7280] bg-transparent focus:outline-none"
                  />
                </div>

                {/* District Selector for active city */}
                <div className="sm:col-span-4 relative flex items-center border-t sm:border-t-0 sm:border-s border-[#E6E3DC]">
                  <MapPin className="w-4 h-4 text-[#0F5132] absolute start-3 pointer-events-none" />
                  <select
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    className="w-full ps-9 pe-3 py-2 text-sm text-[#11181C] bg-transparent focus:outline-none appearance-none cursor-pointer"
                  >
                    <option value="">{t.hero.allDistricts} ({lang === 'ar' ? currentCity.nameAr : currentCity.nameEn})</option>
                    {currentCity.districts.map((d) => (
                      <option key={d.id} value={d.id}>
                        {lang === 'ar' ? d.nameAr : d.nameEn} ({lang === 'ar' ? d.zoneAr : d.zone})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Submit Button */}
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full h-full py-2 px-3 text-xs sm:text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-lg transition-colors flex items-center justify-center gap-1.5 shadow-xs whitespace-nowrap cursor-pointer"
                  >
                    <span>{t.hero.findServiceBtn}</span>
                  </button>
                </div>
              </div>
            </form>

            {/* Quick Category Buttons & Video Tour action */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                  {lang === 'ar' ? 'الخدمات الأكثر طلباً:' : 'Popular Services:'}
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenVideoTour}
                    className="text-xs font-bold text-[#0F5132] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-[#0F5132] text-[#0F5132]" />
                    <span>{lang === 'ar' ? 'فيديو: كيف تعمل دار سيرف' : 'Watch How It Works'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onGoToInstantMatch}
                    className="text-xs font-bold text-[#0F5132] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5 text-[#0F5132]" />
                    <span>{t.hero.instantMatchKicker}</span>
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {[
                  { id: 'ac', labelEn: 'AC Tune-Up', labelAr: 'غسيل مكيفات' },
                  { id: 'cleaning', labelEn: 'Home Cleaning', labelAr: 'نظافة سكنية' },
                  { id: 'plumbing', labelEn: 'Plumbing Leak', labelAr: 'كشف تسربات' },
                  { id: 'electrical', labelEn: 'Electrical Short', labelAr: 'أعطال كهرباء' },
                  { id: 'deep_cleaning', labelEn: 'Villa Deep Clean', labelAr: 'تنظيف فلل' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectCategory(item.id as ServiceCategory);
                      const el = document.getElementById('services');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-3 py-1.5 text-xs font-medium text-[#4B5563] bg-[#F3F2EE] hover:bg-[#E6E3DC] hover:text-[#11181C] rounded-md transition-colors cursor-pointer"
                  >
                    {lang === 'ar' ? item.labelAr : item.labelEn}
                  </button>
                ))}
              </div>
            </div>

            {/* Trust highlights */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-[#E6E3DC]">
              <div className="flex items-center gap-2 text-xs font-medium text-[#4B5563]">
                <ShieldCheck className="w-4 h-4 text-[#0F5132] shrink-0" />
                <span>{t.hero.warrantyTag}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#4B5563]">
                <Award className="w-4 h-4 text-[#0F5132] shrink-0" />
                <span>{t.hero.backgroundChecked}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#4B5563]">
                <Clock className="w-4 h-4 text-[#0F5132] shrink-0" />
                <span>{t.hero.transparentPricing}</span>
              </div>
            </div>

          </div>

          {/* Right Column: LIVE VIDEO HERO Showcase with Floating Glass Cards */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-[#E6E3DC] bg-[#11181C] shadow-xl aspect-4/3 lg:aspect-auto lg:h-[500px] group">
              
              {/* HTML5 Looping Autoplay Video with poster fallback */}
              {!videoError ? (
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  loop
                  playsInline
                  poster="/src/assets/images/hero_riyadh_home_1798566808773.jpg"
                  onError={() => setVideoError(true)}
                  className="w-full h-full object-cover"
                >
                  <source
                    src="https://assets.mixkit.co/videos/preview/mixkit-modern-interior-design-of-a-living-room-42861-large.mp4"
                    type="video/mp4"
                  />
                  Your browser does not support HTML5 video.
                </video>
              ) : (
                <img
                  src="/src/assets/images/hero_riyadh_home_1798566808773.jpg"
                  alt="Contemporary luxury home interior in Saudi Arabia"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              )}

              {/* Cinematic Gradient Scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/40 pointer-events-none" />

              {/* Top Controls: Play/Pause and Mute toggle buttons */}
              <div className="absolute top-4 end-4 z-20 flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlayPause}
                  className="p-2 rounded-full bg-black/50 hover:bg-black/75 backdrop-blur-md text-white border border-white/20 transition-all cursor-pointer"
                  title={isPlaying ? 'Pause video' : 'Play video'}
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="p-2 rounded-full bg-black/50 hover:bg-black/75 backdrop-blur-md text-white border border-white/20 transition-all cursor-pointer"
                  title={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Floating Glass Card 1: Live Booking Ticker */}
              <div className="absolute top-4 start-4 z-20 max-w-[280px] p-2.5 bg-white/90 backdrop-blur-md rounded-2xl border border-white/40 shadow-md text-xs animate-fade-up">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                  <div className="truncate">
                    <span className="font-bold text-[#11181C]">{currentTicker.name}</span>{' '}
                    <span className="text-[#4B5563]">in {currentTicker.district} booked</span>
                    <span className="font-semibold text-[#0F5132] block truncate">
                      {lang === 'ar' ? currentTicker.serviceAr : currentTicker.serviceEn} · {currentTicker.time}
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Glass Card 2: 4.92 Rating Card */}
              <div className="absolute bottom-24 start-4 z-20 p-3 bg-white/90 backdrop-blur-md rounded-2xl border border-white/40 shadow-md flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0F5132] text-white flex items-center justify-center font-bold text-sm">
                  ★
                </div>
                <div>
                  <div className="flex items-center gap-1 font-bold text-sm text-[#11181C]">
                    <span>4.92</span>
                    <span className="text-[11px] text-[#6B7280]">/ 5.0</span>
                  </div>
                  <span className="text-[10px] text-[#4B5563] block font-medium">
                    12,400+ Verified Reviews
                  </span>
                </div>
              </div>

              {/* Floating Glass Card 3: Pro Arriving in 32 min */}
              <div className="absolute bottom-24 end-4 z-20 p-2.5 bg-white/90 backdrop-blur-md rounded-2xl border border-white/40 shadow-md flex items-center gap-2 text-xs">
                <div className="w-2.5 h-2.5 rounded-full bg-[#0F5132] animate-pulse" />
                <div>
                  <span className="font-bold text-[#11181C] block text-[11px]">
                    {lang === 'ar' ? 'فني بالطريق إليك' : 'Pro En Route'}
                  </span>
                  <span className="text-[10px] text-[#0F5132] font-semibold tabular-nums">
                    ~{currentCity.avgArrivalMins} {t.servicesSection.mins} ETA
                  </span>
                </div>
              </div>

              {/* Overlay Bottom Bar */}
              <div className="absolute bottom-4 start-4 end-4 z-20 p-3.5 bg-white/95 backdrop-blur-md rounded-2xl border border-white/40 shadow-sm flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-[#11181C]">
                    {lang === 'ar' ? `معايير جودة ${currentCity.nameAr} المعتمدة` : `${currentCity.nameEn} Standards Certified`}
                  </div>
                  <div className="text-[11px] text-[#4B5563]">
                    {lang === 'ar' ? 'أكثر من 38,000 منزل مخدوم برضا تام' : 'Over 38,000 serviced homes across KSA'}
                  </div>
                </div>
                <div className="text-end">
                  <div className="text-xs font-bold text-[#0F5132] tabular-nums">100% ZATCA</div>
                  <div className="text-[10px] text-[#6B7280]">
                    {lang === 'ar' ? 'فواتير ضريبية نظامية' : 'Electronic Tax Invoices'}
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* 4-Column Metric Strip (Full width row below hero split) */}
        <div className="mt-12 pt-8 border-t border-[#E6E3DC] grid grid-cols-2 md:grid-cols-4 gap-6 text-start">
          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-bold text-[#11181C] tabular-nums">
              {t.metrics.jobsCompleted}
            </div>
            <div className="text-xs sm:text-sm text-[#4B5563]">
              {t.metrics.jobsLabel}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-bold text-[#0F5132] tabular-nums">
              {t.metrics.satisfaction}
            </div>
            <div className="text-xs sm:text-sm text-[#4B5563]">
              {t.metrics.satisfactionLabel}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-bold text-[#11181C] tabular-nums">
              {currentCity.avgArrivalMins} min
            </div>
            <div className="text-xs sm:text-sm text-[#4B5563]">
              {t.metrics.avgResponseLabel} in {lang === 'ar' ? currentCity.nameAr : currentCity.nameEn}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-2xl sm:text-3xl font-bold text-[#11181C] tabular-nums">
              {t.metrics.warranty}
            </div>
            <div className="text-xs sm:text-sm text-[#4B5563]">
              {t.metrics.warrantyLabel}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
