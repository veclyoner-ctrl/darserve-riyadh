import React, { useState } from 'react';
import { Language, Professional, Booking, Review } from '../types';
import { translations } from '../data/translations';
import { X, Star, CheckCircle2 } from 'lucide-react';

interface ReviewModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  targetPro: Professional | null;
  targetBooking?: Booking | null;
  onSubmitReview: (review: Review, bookingId?: string) => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  lang,
  isOpen,
  onClose,
  targetPro,
  targetBooking,
  onSubmitReview,
}) => {
  if (!isOpen || !targetPro) return null;
  const t = translations[lang];

  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [userName, setUserName] = useState<string>(targetBooking?.customerName || 'Sultan Al-Otaibi');
  const [userDistrict, setUserDistrict] = useState<string>(targetBooking?.district || 'Hittin, Riyadh');
  const [comment, setComment] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      userName: userName.trim() || 'Resident',
      userDistrict: userDistrict.trim() || 'Riyadh',
      rating,
      date: new Date().toISOString().split('T')[0],
      commentEn: comment.trim(),
      commentAr: comment.trim(),
      professionalId: targetPro.id,
      serviceId: targetBooking?.serviceId,
    };

    onSubmitReview(newReview, targetBooking?.id);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1400);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#E6E3DC] overflow-hidden animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#E6E3DC] flex items-center justify-between bg-[#FAFAF8]">
          <h3 className="text-base sm:text-lg font-bold text-[#11181C]">
            {t.reviewModal.title}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#11181C] hover:bg-[#F3F2EE] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-3 animate-fade-up">
            <div className="w-12 h-12 rounded-full bg-[#EDF4F0] text-[#0F5132] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <p className="text-sm font-bold text-[#11181C]">
              {t.reviewModal.thankYou}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            
            {/* Target specialist banner */}
            <div className="flex items-center gap-3 p-3 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC]">
              <img
                src={targetPro.avatar}
                alt={targetPro.nameEn}
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-lg object-cover border border-[#E6E3DC]"
              />
              <div>
                <span className="text-[11px] text-[#6B7280] block">
                  {lang === 'ar' ? 'تقييم الفني المعتمد:' : 'Reviewing Specialist:'}
                </span>
                <span className="text-sm font-bold text-[#11181C]">
                  {lang === 'ar' ? targetPro.nameAr : targetPro.nameEn}
                </span>
              </div>
            </div>

            {/* Star Rating Picker */}
            <div className="space-y-1.5 text-center py-2">
              <span className="text-xs font-semibold text-[#4B5563] block">
                {t.reviewModal.ratingLabel}
              </span>
              <div className="flex items-center justify-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(null)}
                    className="p-1 focus:outline-none transition-transform hover:scale-110"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        (hoverRating !== null ? hoverRating >= star : rating >= star)
                          ? 'text-amber-500 fill-amber-500'
                          : 'text-[#D1CCC1]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Author info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-[#4B5563]">
                  {t.bookingModal.fullName}
                </label>
                <input
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-[#4B5563]">
                  {t.bookingModal.district}
                </label>
                <input
                  type="text"
                  value={userDistrict}
                  onChange={(e) => setUserDistrict(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
                />
              </div>
            </div>

            {/* Written Review */}
            <div className="space-y-1">
              <label className="text-xs font-medium text-[#4B5563]">
                {t.reviewModal.writtenReview}
              </label>
              <textarea
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={t.reviewModal.placeholder}
                className="w-full px-3 py-2 text-xs text-[#11181C] bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
              />
            </div>

            {/* Actions */}
            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs text-[#4B5563] hover:text-[#11181C] rounded-lg"
              >
                {t.bookingModal.back}
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-xl transition-colors shadow-xs"
              >
                {t.reviewModal.submitReview}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
