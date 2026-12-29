import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { Sparkles, Copy, Check, Clock, X } from 'lucide-react';

interface OfferCountdownBannerProps {
  lang: Language;
  onCodeCopied: () => void;
}

export const OfferCountdownBanner: React.FC<OfferCountdownBannerProps> = ({
  lang,
  onCodeCopied,
}) => {
  const [isVisible, setIsVisible] = useState(true);
  const [copied, setCopied] = useState(false);

  // Countdown timer initialized to 4 hours, 18 mins, 32 secs
  const [timeLeft, setTimeLeft] = useState({
    hours: 4,
    minutes: 18,
    seconds: 32,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 4, minutes: 0, seconds: 0 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!isVisible) return null;

  const handleCopy = () => {
    navigator.clipboard?.writeText('RIYADH20');
    setCopied(true);
    onCodeCopied();
    setTimeout(() => setCopied(false), 2000);
  };

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="bg-[#0F5132] text-white py-2.5 px-4 text-xs font-medium border-b border-emerald-900 flex items-center justify-between gap-3 relative z-30 transition-all">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-2.5 w-full">
        
        {/* Offer text */}
        <div className="flex items-center gap-2 text-center sm:text-start">
          <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse" />
          <span>
            {lang === 'ar'
              ? 'عرض الصيف الحصري: خصم 20% على كافة خدمات التكييف والسباكة والنظافة بكوبون'
              : 'Limited-Time Summer Offer: 20% OFF across all AC, Plumbing & Cleaning with code'}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="px-2 py-0.5 rounded bg-white text-[#0F5132] font-bold text-[11px] tracking-wider hover:bg-emerald-50 transition-colors flex items-center gap-1 cursor-pointer shadow-2xs"
          >
            <span>RIYADH20</span>
            {copied ? <Check className="w-3 h-3 text-[#0F5132]" /> : <Copy className="w-3 h-3 text-[#0F5132]" />}
          </button>
        </div>

        {/* Real-time countdown timer */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 font-bold tabular-nums text-emerald-100 bg-emerald-950/40 px-2 py-0.5 rounded-md">
            <Clock className="w-3.5 h-3.5 text-emerald-300" />
            <span>
              {pad(timeLeft.hours)}:{pad(timeLeft.minutes)}:{pad(timeLeft.seconds)}
            </span>
          </div>
          
          <button
            type="button"
            onClick={() => setIsVisible(false)}
            className="text-emerald-200 hover:text-white p-1 cursor-pointer"
            aria-label="Dismiss banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
