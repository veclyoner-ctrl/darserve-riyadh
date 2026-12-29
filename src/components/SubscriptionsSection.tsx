import React, { useState } from 'react';
import { Language, SubscriptionPlan, UserSubscription, SaudiCityInfo } from '../types';
import { translations } from '../data/translations';
import { SUBSCRIPTION_PLANS } from '../data/mockData';
import { Sparkles, Check, ArrowRight, ShieldCheck, RefreshCw, X, AlertCircle } from 'lucide-react';

interface SubscriptionsSectionProps {
  lang: Language;
  currentCity: SaudiCityInfo;
  activeSubscriptions: UserSubscription[];
  onSubscribePlan: (newSub: UserSubscription) => void;
  onCancelSub: (subId: string) => void;
}

export const SubscriptionsSection: React.FC<SubscriptionsSectionProps> = ({
  lang,
  currentCity,
  activeSubscriptions,
  onSubscribePlan,
  onCancelSub,
}) => {
  const t = translations[lang];

  const [selectedPlanForCheckout, setSelectedPlanForCheckout] = useState<SubscriptionPlan | null>(null);
  const [selectedDistrict, setSelectedDistrict] = useState(currentCity.districts[0]?.nameEn || 'Al Olaya');
  const [paymentMethod, setPaymentMethod] = useState<'mada' | 'apple_pay' | 'card'>('mada');
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const handleConfirmSubscribe = () => {
    if (!selectedPlanForCheckout) return;

    const subId = `SUB-${Math.floor(1000 + Math.random() * 9000)}`;
    const nextDate = new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0];

    const newSub: UserSubscription = {
      id: subId,
      planId: selectedPlanForCheckout.id,
      planName: lang === 'ar' ? selectedPlanForCheckout.nameAr : selectedPlanForCheckout.nameEn,
      status: 'active',
      pricePerMonth: selectedPlanForCheckout.pricePerMonth,
      startDate: new Date().toISOString().split('T')[0],
      nextBillingDate: nextDate,
      renewalCount: 1,
      cityId: currentCity.id,
      district: selectedDistrict,
    };

    onSubscribePlan(newSub);
    setCheckoutComplete(true);
    setTimeout(() => {
      setCheckoutComplete(false);
      setSelectedPlanForCheckout(null);
    }, 1800);
  };

  return (
    <section id="subscriptions" className="py-16 lg:py-24 border-b border-[#E6E3DC] bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-[#0F5132] bg-[#EDF4F0]">
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{t.subscriptions.badge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#11181C]">
              {t.subscriptions.title}
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563]">
              {t.subscriptions.subtitle}
            </p>
          </div>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SUBSCRIPTION_PLANS.map((plan) => {
            const isSubscribed = activeSubscriptions.some((s) => s.planId === plan.id && s.status === 'active');

            return (
              <div
                key={plan.id}
                className={`relative rounded-2xl border p-6 flex flex-col justify-between transition-all ${
                  plan.popular
                    ? 'border-[#0F5132] bg-white shadow-sm ring-1 ring-[#0F5132]/30'
                    : 'border-[#E6E3DC] bg-[#FAFAF8] hover:border-[#D1CCC1]'
                }`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-3 start-6 px-2.5 py-0.5 rounded-full bg-[#0F5132] text-white text-[10px] font-bold uppercase tracking-wider shadow-2xs">
                    {t.subscriptions.popularPlan}
                  </div>
                )}

                <div className="space-y-4">
                  {/* Plan Name & Tagline */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="text-base font-bold text-[#11181C]">
                        {lang === 'ar' ? plan.nameAr : plan.nameEn}
                      </h3>
                      <span className="text-[11px] font-bold text-[#0F5132] bg-[#EDF4F0] px-2 py-0.5 rounded-md">
                        {t.subscriptions.saveBadge} {plan.discountPercentage}%
                      </span>
                    </div>

                    <p className="text-xs text-[#6B7280] leading-snug">
                      {lang === 'ar' ? plan.taglineAr : plan.taglineEn}
                    </p>
                  </div>

                  {/* Pricing Box */}
                  <div className="pt-2 border-t border-[#E6E3DC]">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl sm:text-3xl font-bold text-[#11181C] tabular-nums">
                        {plan.pricePerMonth}
                      </span>
                      <span className="text-xs font-semibold text-[#0F5132]">
                        {t.servicesSection.sar} {t.subscriptions.billedMonthly}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#6B7280] line-through tabular-nums">
                      {plan.originalPricePerMonth} {t.servicesSection.sar} / month standard
                    </div>
                  </div>

                  {/* Features list */}
                  <div className="pt-3 border-t border-[#E6E3DC] space-y-2">
                    <span className="text-[11px] font-bold text-[#11181C] block">
                      {lang === 'ar' ? plan.frequencyAr : plan.frequencyEn}
                    </span>
                    {(lang === 'ar' ? plan.featuresAr : plan.featuresEn).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-[#4B5563]">
                        <Check className="w-3.5 h-3.5 text-[#0F5132] shrink-0 mt-0.5" />
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action button */}
                <div className="pt-6">
                  {isSubscribed ? (
                    <div className="p-2.5 rounded-xl bg-[#EDF4F0] text-center text-xs font-bold text-[#0F5132]">
                      ✓ {lang === 'ar' ? 'أنت مشترك حالياً' : 'Active Subscription'}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setSelectedPlanForCheckout(plan)}
                      className={`w-full py-2.5 px-3 text-xs sm:text-sm font-bold rounded-xl transition-colors shadow-xs flex items-center justify-center gap-1.5 cursor-pointer ${
                        plan.popular
                          ? 'bg-[#0F5132] text-white hover:bg-[#0B3D26]'
                          : 'bg-white text-[#11181C] border border-[#E6E3DC] hover:bg-[#F3F2EE]'
                      }`}
                    >
                      <span>{t.subscriptions.subscribeNow}</span>
                      <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Subscription Checkout Modal */}
      {selectedPlanForCheckout && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div
            className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-[#E6E3DC] overflow-hidden animate-modal-in p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-[#E6E3DC] pb-3">
              <div>
                <span className="text-[11px] font-bold text-[#0F5132] uppercase tracking-wider">
                  {t.subscriptions.badge}
                </span>
                <h3 className="text-lg font-bold text-[#11181C]">
                  {lang === 'ar' ? selectedPlanForCheckout.nameAr : selectedPlanForCheckout.nameEn}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPlanForCheckout(null)}
                className="p-1 rounded-lg text-[#6B7280] hover:text-[#11181C]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {checkoutComplete ? (
              <div className="text-center py-6 space-y-2 animate-fade-up">
                <div className="w-12 h-12 rounded-full bg-[#EDF4F0] text-[#0F5132] flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-[#11181C]">
                  {t.subscriptions.subSuccessTitle}
                </h4>
                <p className="text-xs text-[#4B5563]">
                  {t.subscriptions.subSuccessDesc}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Summary */}
                <div className="p-3.5 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] space-y-1.5 text-xs">
                  <div className="flex justify-between font-semibold text-[#11181C]">
                    <span>Monthly Rate:</span>
                    <span className="tabular-nums">{selectedPlanForCheckout.pricePerMonth} {t.servicesSection.sar}</span>
                  </div>
                  <div className="flex justify-between text-[#0F5132]">
                    <span>Plan Savings:</span>
                    <span>{selectedPlanForCheckout.discountPercentage}% OFF regular visits</span>
                  </div>
                  <div className="flex justify-between text-[#6B7280]">
                    <span>Renewal Period:</span>
                    <span>Every 30 days (Auto-renews, cancel anytime)</span>
                  </div>
                </div>

                {/* District selector */}
                <div className="space-y-1 text-xs">
                  <label className="font-semibold text-[#4B5563] block">
                    {lang === 'ar' ? 'حدد الحي المشمول بالاشتراك:' : 'Select Serviced District:'}
                  </label>
                  <select
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#E6E3DC] rounded-xl text-xs cursor-pointer focus:outline-none focus:border-[#0F5132]"
                  >
                    {currentCity.districts.map((d) => (
                      <option key={d.id} value={lang === 'ar' ? d.nameAr : d.nameEn}>
                        {lang === 'ar' ? d.nameAr : d.nameEn}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Payment demo selector */}
                <div className="space-y-1.5 text-xs">
                  <label className="font-semibold text-[#11181C] block">
                    {t.bookingModal.paymentMethod}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'mada', label: 'mada Debit' },
                      { id: 'apple_pay', label: 'Apple Pay' },
                      { id: 'card', label: 'Credit Card' },
                    ].map((pm) => (
                      <button
                        key={pm.id}
                        type="button"
                        onClick={() => setPaymentMethod(pm.id as any)}
                        className={`p-2 rounded-lg border text-center text-[11px] font-semibold cursor-pointer ${
                          paymentMethod === pm.id
                            ? 'border-[#0F5132] bg-[#EDF4F0] text-[#0F5132]'
                            : 'border-[#E6E3DC] bg-white text-[#4B5563]'
                        }`}
                      >
                        {pm.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Demo note */}
                <div className="p-2.5 bg-[#FFFBEB] rounded-lg border border-[#FDE68A] text-[11px] text-[#92400E] flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.bookingModal.demoNotice}</span>
                </div>

                {/* Confirm Subscribe */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleConfirmSubscribe}
                    className="w-full py-3 px-4 text-xs sm:text-sm font-bold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-xl transition-colors shadow-xs cursor-pointer"
                  >
                    {t.subscriptions.subscribeNow} ({selectedPlanForCheckout.pricePerMonth} {t.servicesSection.sar}/mo)
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
