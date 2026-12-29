import React from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { Play, Clock, Star, ShieldCheck, ArrowRight, Eye } from 'lucide-react';

interface VideoShowcaseSectionProps {
  lang: Language;
  onOpenVideoModal: (title: string, videoUrl: string, poster: string) => void;
  onBookService: (serviceCategory: string) => void;
}

export const VideoShowcaseSection: React.FC<VideoShowcaseSectionProps> = ({
  lang,
  onOpenVideoModal,
  onBookService,
}) => {
  const t = translations[lang];

  const showcaseVideos = [
    {
      id: 'vid-ac',
      titleEn: 'AC Chemical Deep Coil Wash & Sanitization',
      titleAr: 'غسيل وتعقيم فلاتر وزعانف مكيفات سبليت بالضغط',
      descEn: 'Watch our certified technician perform chemical evaporator coil foam cleaning, drain declogging, and digital freon gauge calibration.',
      descAr: 'شاهد الفني المعتمد أثناء تنظيف زعانف المكيف بالمادة الرغوية وتسليك مجرى التصريف ومعايرة ضغط الفريون بأحدث الأجهزة الرقمية.',
      duration: '1:45',
      category: 'ac',
      poster: '/src/assets/images/service_ac_maintenance_1798566809346.jpg',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-man-working-with-tools-42456-large.mp4',
    },
    {
      id: 'vid-cleaning',
      titleEn: 'Villa Marble Restoration & Hypoallergenic Sanitization',
      titleAr: 'جلي وتلميع رخام الفلل والتعقيم السكني الطبي',
      descEn: 'Inspect our two-member sanitation team restoring marble luster, extracting deep dust with HEPA vacuums, and steam sanitizing kitchen grout.',
      descAr: 'تابع فريق التعقيم أثناء جلي وتلميع الرخام، وسحب الأتربة الناعمة بمكانس هيبا الطبية، وتعقيم فواصل بلاط المطابخ بالبخار.',
      duration: '2:10',
      category: 'cleaning',
      poster: '/src/assets/images/service_home_cleaning_1798566810221.jpg',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-cleaning-a-kitchen-counter-with-a-cloth-42935-large.mp4',
    },
    {
      id: 'vid-electrical',
      titleEn: 'Thermal Camera Breaker Diagnostic & Load Balancing',
      titleAr: 'فحص القواطع الكهربائية بالكاميرا الحرارية وموازنة الأحمال',
      descEn: 'See how certified electricians isolate burnt wiring behind Schneider panels using Fluke thermal cameras before breaker fires occur.',
      descAr: 'شاهد كيف يكشف مهندسو الكهرباء الأسلاك التالفة والحرارة المرتفعة خلف القواطع بكاميرا الأشعة تحت الحمراء لتفادي التماسات الصيف.',
      duration: '1:30',
      category: 'electrical',
      poster: '/src/assets/images/service_electrical_plumbing_1798566810455.jpg',
      videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-working-on-a-circuit-breaker-42460-large.mp4',
    },
  ];

  const videoTestimonials = [
    {
      id: 'test-1',
      name: 'Dr. Faisal Al-Shahrani',
      district: 'Hittin, Riyadh',
      rating: 5,
      quoteEn: '“The AC technician arrived with high-end digital gauges and left the bedroom freezing in 48°C heat. Outstanding precision.”',
      quoteAr: '“حضر فني التكييف بأحدث أجهزة القياس الرقمية، وأعاد برودة الغرفة كأن المكيف جديد في عز حرارة الصيف.”',
      service: 'AC Tune-up',
      avatar: '/src/assets/images/pro_technician_male_1798566810832.jpg',
    },
    {
      id: 'test-2',
      name: 'Reem Al-Ghamdi',
      district: 'Al Olaya, Riyadh',
      rating: 5,
      quoteEn: '“Spotless marble polishing and zero chemical stench. The supervisors checked every corner before handover.”',
      quoteAr: '“تلميع رخام خيالي وبدون أي روائح كيميائية مزعجة، والمشرفة دققت على كل زاوية قبل تسليم العمل.”',
      service: 'Villa Cleaning',
      avatar: '/src/assets/images/pro_specialist_female_1798566810336.jpg',
    },
    {
      id: 'test-3',
      name: 'Eng. Majed Al-Dosari',
      district: 'Al Yasmin, Riyadh',
      rating: 5,
      quoteEn: '“Fixed a recurrent electrical trip that two other contractors could not diagnose. Clear ZATCA electronic invoice.”',
      quoteAr: '“عالج التماس كهربائي متكرر عجز عنه فنيون سابقون، ومع فاتورة ضريبية إلكترونية واضحة.”',
      service: 'Electrical Repair',
      avatar: '/src/assets/images/pro_technician_male_1798566810832.jpg',
    },
  ];

  return (
    <section className="py-16 lg:py-24 border-b border-[#E6E3DC] bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section 1: Video Showcase Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#0F5132] bg-[#EDF4F0]">
              <Eye className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'فيديوهات توثيقية حقيقية' : 'Inside Our Field Work'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#11181C]">
              {lang === 'ar' ? 'شاهد خبراء دار سيرف أثناء أداء مهامهم' : 'Watch Certified Specialists in Action'}
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563]">
              {lang === 'ar'
                ? 'فيديوهات عالية الدقة توضح الأدوات الرقمية والمواد المعتمدة المستخدمة في صيانة منازل المملكة.'
                : 'See the specialized diagnostic tools, HEPA vacuums, and hospital-grade sanitizers we deploy on every visit.'}
            </p>
          </div>
        </div>

        {/* 3 Video Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {showcaseVideos.map((vid) => (
            <div
              key={vid.id}
              onClick={() => onOpenVideoModal(lang === 'ar' ? vid.titleAr : vid.titleEn, vid.videoUrl, vid.poster)}
              className="group bg-white rounded-2xl border border-[#E6E3DC] hover:border-[#0F5132] overflow-hidden transition-all shadow-2xs hover:shadow-md cursor-pointer flex flex-col justify-between"
            >
              <div>
                {/* Video thumbnail with play trigger */}
                <div className="relative aspect-16/10 overflow-hidden bg-black">
                  <img
                    src={vid.poster}
                    alt={vid.titleEn}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Play circle */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/90 text-[#0F5132] shadow-xl flex items-center justify-center group-hover:scale-115 group-hover:bg-[#0F5132] group-hover:text-white transition-all">
                      <Play className="w-5 h-5 ms-0.5 fill-current" />
                    </div>
                  </div>

                  {/* Duration Tag */}
                  <div className="absolute bottom-3 end-3 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-xs text-white text-[11px] font-semibold flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{vid.duration}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 space-y-2">
                  <h3 className="text-base font-bold text-[#11181C] group-hover:text-[#0F5132] transition-colors leading-snug">
                    {lang === 'ar' ? vid.titleAr : vid.titleEn}
                  </h3>
                  <p className="text-xs text-[#4B5563] leading-relaxed line-clamp-2">
                    {lang === 'ar' ? vid.descAr : vid.descEn}
                  </p>
                </div>
              </div>

              {/* Action row */}
              <div className="p-5 pt-0 flex items-center justify-between text-xs border-t border-[#E6E3DC]/60 pt-3">
                <span className="font-semibold text-[#0F5132] flex items-center gap-1">
                  <span>{lang === 'ar' ? 'تشغيل الفيديو' : 'Watch Case Video'}</span>
                  <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                </span>
                <span className="text-[11px] text-[#6B7280]">
                  {t.hero.warrantyTag}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Section 2: Customer Video Testimonials Strip */}
        <div className="pt-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#11181C]">
              {lang === 'ar' ? 'تجارب موثقة من أصحاب الفلل والشقق' : 'Verified Resident Experiences'}
            </h3>
            <span className="text-xs font-semibold text-[#0F5132]">
              4.92 / 5 Average Rating
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {videoTestimonials.map((tItem) => (
              <div
                key={tItem.id}
                className="p-5 bg-white rounded-2xl border border-[#E6E3DC] space-y-4 shadow-2xs flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-amber-500">
                      {Array.from({ length: tItem.rating }).map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-[#0F5132] flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" />
                      <span>{tItem.service}</span>
                    </span>
                  </div>

                  <p className="text-xs text-[#11181C] leading-relaxed italic">
                    {lang === 'ar' ? tItem.quoteAr : tItem.quoteEn}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E6E3DC] flex items-center gap-3">
                  <img
                    src={tItem.avatar}
                    alt={tItem.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border border-[#E6E3DC]"
                  />
                  <div>
                    <h5 className="text-xs font-bold text-[#11181C]">
                      {tItem.name}
                    </h5>
                    <span className="text-[11px] text-[#6B7280]">
                      {tItem.district}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
