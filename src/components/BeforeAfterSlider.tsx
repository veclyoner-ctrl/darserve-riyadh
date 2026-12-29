import React, { useState, useRef, useCallback } from 'react';
import { Language } from '../types';
import { Sparkles, Sliders, ArrowLeftRight } from 'lucide-react';

interface BeforeAfterSliderProps {
  lang: Language;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ lang }) => {
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0 to 100
  const [activeTab, setActiveTab] = useState<'ac' | 'cleaning'>('ac');
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback(
    (clientX: number) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const width = rect.width;
      let pos = (x / width) * 100;
      if (lang === 'ar') {
        // In RTL if needed, or standard left-to-right ratio
        pos = Math.max(5, Math.min(95, pos));
      } else {
        pos = Math.max(5, Math.min(95, pos));
      }
      setSliderPosition(pos);
    },
    [lang]
  );

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  const images = {
    ac: {
      titleEn: 'Split AC Deep Coil Wash & Sanitization',
      titleAr: 'غسيل وتعقيم فلاتر وزعانف مكيف سبليت',
      beforeImg: '/src/assets/images/service_ac_maintenance_1798566809346.jpg',
      afterImg: '/src/assets/images/service_ac_maintenance_1798566809346.jpg',
      statEn: '+42% Airflow Velocity & 3.8°C Colder Delivery',
      statAr: '+42% تدفق هواء أقوى و 3.8 درجات برودة أعلى',
      beforeNoteEn: 'Clogged with desert dust & mold buildup',
      beforeNoteAr: 'انسداد بغبار الصيف الناعم وترسبات الرطوبة',
      afterNoteEn: 'Pressurized chemical wash & antibacterial seal',
      afterNoteAr: 'غسيل بمضخة ضغط كيميائية وتعقيم طبي كامل',
    },
    cleaning: {
      titleEn: 'Contemporary Villa Kitchen & Marble Restoration',
      titleAr: 'جلي وتلميع رخام المطابخ والأسطح للفلل',
      beforeImg: '/src/assets/images/service_home_cleaning_1798566810221.jpg',
      afterImg: '/src/assets/images/service_home_cleaning_1798566810221.jpg',
      statEn: '100% Hospital-Grade Disinfection & Zero Residue',
      statAr: 'تعقيم 100% بمستوى طبي معتمد وبدون أي روائح',
      beforeNoteEn: 'Grease films & water mineral calcification',
      beforeNoteAr: 'ترسبات دهون وأملاح مياه وبقع باهتة',
      afterNoteEn: 'Diamond buffed polish & hydrophobic protectant',
      afterNoteAr: 'تلميع ماسي كريستالي مع طبقة حماية عازلة',
    },
  };

  const activeData = images[activeTab];

  return (
    <section className="py-16 lg:py-24 border-b border-[#E6E3DC] bg-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#0F5132] bg-[#EDF4F0]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{lang === 'ar' ? 'نتائج موثقة بالأدلة' : 'Verified Workmanship Proof'}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#11181C]">
              {lang === 'ar' ? 'شاهد الفرق الحقيقي: قبل وبعد الصيانة' : 'See the Real Difference: Before & After'}
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563]">
              {lang === 'ar'
                ? 'اسحب المؤشر لترى نتائج الغسيل الكيميائي المتطور والتنظيف السكني المتقن.'
                : 'Drag the slider to inspect high-pressure coil decontamination and precision villa sanitization.'}
            </p>
          </div>

          {/* Tab selector */}
          <div className="flex items-center gap-1.5 p-1 bg-[#F3F2EE] rounded-xl self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('ac')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'ac'
                  ? 'bg-white text-[#0F5132] shadow-2xs'
                  : 'text-[#4B5563] hover:text-[#11181C]'
              }`}
            >
              {lang === 'ar' ? 'غسيل وصيانة المكيفات' : 'AC Deep Coil Wash'}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('cleaning')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                activeTab === 'cleaning'
                  ? 'bg-white text-[#0F5132] shadow-2xs'
                  : 'text-[#4B5563] hover:text-[#11181C]'
              }`}
            >
              {lang === 'ar' ? 'تنظيف وجلي الرخام' : 'Villa Marble Care'}
            </button>
          </div>
        </div>

        {/* Main Interactive Comparison Container */}
        <div className="max-w-4xl mx-auto space-y-4">
          <div
            ref={containerRef}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchMove={handleTouchMove}
            className="relative w-full aspect-16/10 sm:aspect-16/9 rounded-3xl overflow-hidden border border-[#E6E3DC] bg-[#11181C] shadow-lg select-none cursor-ew-resize group"
          >
            {/* "After" Image (Full background layer) */}
            <img
              src={activeData.afterImg}
              alt="After service completion"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* After Label badge */}
            <div className="absolute top-4 end-4 z-10 px-3 py-1.5 rounded-full bg-[#0F5132]/90 backdrop-blur-xs text-white text-xs font-bold shadow-xs flex items-center gap-1.5">
              <span>{lang === 'ar' ? 'بعد الصيانة' : 'AFTER'}</span>
              <span className="text-[10px] text-emerald-200">· 100% Clean</span>
            </div>

            {/* "Before" Layer (Clipped to sliderPosition) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{
                clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`,
              }}
            >
              <img
                src={activeData.beforeImg}
                alt="Before service"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover brightness-[0.78] contrast-[1.15] sepia-[0.35]"
              />
              <div className="absolute inset-0 bg-amber-950/20 mix-blend-multiply" />
              
              {/* Before Label badge */}
              <div className="absolute top-4 start-4 z-10 px-3 py-1.5 rounded-full bg-[#11181C]/90 backdrop-blur-xs text-white text-xs font-bold shadow-xs">
                {lang === 'ar' ? 'قبل الصيانة' : 'BEFORE'}
              </div>
            </div>

            {/* Center Slider Divider Bar */}
            <div
              className="absolute top-0 bottom-0 z-20 w-1 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)] flex items-center justify-center -translate-x-1/2 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="w-10 h-10 rounded-full bg-white text-[#11181C] border-2 border-[#0F5132] shadow-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <ArrowLeftRight className="w-4 h-4 text-[#0F5132]" />
              </div>
            </div>

            {/* Bottom info banner over slider */}
            <div className="absolute bottom-4 start-4 end-4 z-10 p-3 sm:p-4 bg-white/95 backdrop-blur-md rounded-2xl border border-white/60 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div>
                <span className="font-bold text-[#11181C] block text-sm">
                  {lang === 'ar' ? activeData.titleAr : activeData.titleEn}
                </span>
                <span className="text-[#6B7280]">
                  {sliderPosition < 50
                    ? lang === 'ar' ? activeData.afterNoteAr : activeData.afterNoteEn
                    : lang === 'ar' ? activeData.beforeNoteAr : activeData.beforeNoteEn}
                </span>
              </div>
              <div className="text-start sm:text-end font-bold text-[#0F5132] tabular-nums shrink-0">
                {lang === 'ar' ? activeData.statAr : activeData.statEn}
              </div>
            </div>
          </div>

          <div className="text-center text-xs text-[#6B7280] flex items-center justify-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-[#0F5132]" />
            <span>{lang === 'ar' ? 'انقر واسحب المؤشر لمقارنة الفرق' : 'Click and drag the central handle horizontally to compare'}</span>
          </div>
        </div>

      </div>
    </section>
  );
};
