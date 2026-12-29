import React, { useState } from 'react';
import { Language, Booking } from '../types';
import { translations } from '../data/translations';
import { X, Heart, CheckCircle2 } from 'lucide-react';

interface TipProModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  booking: Booking | null;
  onSendTip: (bookingId: string, amount: number) => void;
}

export const TipProModal: React.FC<TipProModalProps> = ({
  lang,
  isOpen,
  onClose,
  booking,
  onSendTip,
}) => {
  if (!isOpen || !booking) return null;
  const t = translations[lang];

  const [selectedAmount, setSelectedAmount] = useState<number>(20);
  const [customVal, setCustomVal] = useState<string>('');
  const [isCustom, setIsCustom] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);

  const finalAmount = isCustom ? (parseFloat(customVal) || 0) : selectedAmount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (finalAmount <= 0) return;

    onSendTip(booking.id, finalAmount);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className="relative w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-[#E6E3DC] overflow-hidden animate-modal-in p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-[#E6E3DC] pb-3">
          <div>
            <h3 className="text-base font-bold text-[#11181C]">
              {t.tipModal.title}
            </h3>
            <p className="text-xs text-[#6B7280]">
              {booking.professionalName} · {booking.serviceName}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#6B7280] hover:text-[#11181C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="text-center py-6 space-y-2 animate-fade-up">
            <div className="w-12 h-12 rounded-full bg-[#EDF4F0] text-[#0F5132] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-[#11181C]">
              {t.tipModal.tipSent}
            </h4>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-xs text-[#4B5563]">
              {t.tipModal.subtitle}
            </p>

            {/* Predefined Tip Options */}
            <div className="grid grid-cols-3 gap-2">
              {[10, 20, 50].map((amt) => {
                const isSelected = !isCustom && selectedAmount === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => {
                      setIsCustom(false);
                      setSelectedAmount(amt);
                    }}
                    className={`py-3 rounded-xl border text-center font-bold text-xs tabular-nums cursor-pointer ${
                      isSelected
                        ? 'border-[#0F5132] bg-[#EDF4F0] text-[#0F5132]'
                        : 'border-[#E6E3DC] bg-white text-[#11181C] hover:bg-[#FAFAF8]'
                    }`}
                  >
                    {amt} {t.servicesSection.sar}
                  </button>
                );
              })}
            </div>

            {/* Custom Tip Input */}
            <div className="space-y-1 text-xs">
              <label className="font-semibold text-[#4B5563]">
                {t.tipModal.customTip}
              </label>
              <input
                type="number"
                min="5"
                max="500"
                placeholder="e.g. 35"
                value={customVal}
                onChange={(e) => {
                  setIsCustom(true);
                  setCustomVal(e.target.value);
                }}
                className="w-full px-3 py-2 bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132] tabular-nums"
              />
            </div>

            {/* Submit */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={finalAmount <= 0}
                className="w-full py-2.5 px-4 text-xs font-bold text-white bg-[#0F5132] hover:bg-[#0B3D26] disabled:opacity-50 rounded-xl transition-colors shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>{t.tipModal.sendTip} ({finalAmount} {t.servicesSection.sar})</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
