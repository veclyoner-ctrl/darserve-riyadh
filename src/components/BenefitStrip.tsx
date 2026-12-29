import React from 'react';
import { Language } from '../types';
import { Clock, ShieldCheck, DollarSign, Award, CreditCard, Sparkles } from 'lucide-react';

interface BenefitStripProps {
  lang: Language;
}

export const BenefitStrip: React.FC<BenefitStripProps> = ({ lang }) => {
  const benefits = [
    {
      icon: Clock,
      titleEn: 'Save 4+ Hours Weekly',
      titleAr: 'وفر 4+ ساعات أسبوعياً',
      descEn: 'Zero haggling or waiting; book vetted tradesmen in 60s',
      descAr: 'وداعاً للمساومات، احجز فنيك المعتمد في دقيقة',
    },
    {
      icon: DollarSign,
      titleEn: 'Upfront Fixed SAR Pricing',
      titleAr: 'أسعار ثابتة بالريال',
      descEn: 'Transparent ZATCA invoices with itemized 15% VAT',
      descAr: 'فواتير ضريبية نظامية واضحة ومحددة سلفاً',
    },
    {
      icon: Award,
      titleEn: '100% Background Checked',
      titleAr: 'فنيون نظاميون ومفحوصون',
      descEn: 'Verified Iqama/ID, insured, and skills-audited',
      descAr: 'هويات وإقامات نظامية وفحص أمني وفني شامل',
    },
    {
      icon: ShieldCheck,
      titleEn: '30-Day Golden Guarantee',
      titleAr: 'ضمان ذهبي 30 يوماً',
      descEn: 'Free re-inspection and labor fix or money-back',
      descAr: 'إعادة إصلاح مجانية عند تكرار العطل أو استرداد المبلغ',
    },
    {
      icon: CreditCard,
      titleEn: 'Pay After Inspection',
      titleAr: 'الدفع بعد المعاينة',
      descEn: 'mada, Apple Pay, Visa, or Cash on Completion',
      descAr: 'مدى، أبل باي، أو الدفع نقداً بعد فحص النتيجة',
    },
  ];

  return (
    <div className="bg-[#FAFAF8] py-8 border-b border-[#E6E3DC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {benefits.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div key={idx} className="space-y-1.5 text-start">
                <div className="w-8 h-8 rounded-lg bg-[#EDF4F0] text-[#0F5132] flex items-center justify-center mb-2">
                  <Icon className="w-4 h-4" />
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-[#11181C] leading-snug">
                  {lang === 'ar' ? b.titleAr : b.titleEn}
                </h4>
                <p className="text-[11px] text-[#6B7280] leading-relaxed">
                  {lang === 'ar' ? b.descAr : b.descEn}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
