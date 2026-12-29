import React from 'react';
import { Language, Review } from '../types';
import { translations } from '../data/translations';
import { Star, ShieldCheck, Quote } from 'lucide-react';

interface TestimonialsSectionProps {
  lang: Language;
  reviews: Review[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ lang, reviews }) => {
  const t = translations[lang];

  return (
    <section id="reviews" className="py-16 lg:py-24 border-b border-[#E6E3DC] bg-[#FAFAF8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-2xl mb-12 space-y-2">
          <span className="text-xs font-semibold tracking-wider text-[#0F5132] uppercase">
            {t.testimonials.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#11181C]">
            {t.testimonials.title}
          </h2>
          <p className="text-sm sm:text-base text-[#4B5563]">
            {t.testimonials.subtitle}
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.slice(0, 4).map((rev) => (
            <div
              key={rev.id}
              className="p-5 bg-white rounded-xl border border-[#E6E3DC] hover:border-[#D1CCC1] transition-all flex flex-col justify-between space-y-4 shadow-2xs"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5 text-amber-500">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                    ))}
                  </div>

                  <span className="text-[11px] font-semibold text-[#0F5132] flex items-center gap-1">
                    <ShieldCheck className="w-3 h-3" />
                    <span>{t.testimonials.verifiedBooking}</span>
                  </span>
                </div>

                <p className="text-xs text-[#4B5563] leading-relaxed">
                  "{lang === 'ar' ? rev.commentAr : rev.commentEn}"
                </p>
              </div>

              <div className="pt-3 border-t border-[#E6E3DC] flex items-baseline justify-between text-xs">
                <span className="font-bold text-[#11181C]">{rev.userName}</span>
                <span className="text-[11px] text-[#6B7280]">{rev.userDistrict}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
