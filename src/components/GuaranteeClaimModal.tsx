import React, { useState } from 'react';
import { Language, GuaranteeClaim, Booking } from '../types';
import { translations } from '../data/translations';
import { X, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface GuaranteeClaimModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  userBookings: Booking[];
  onSubmitClaim: (claim: GuaranteeClaim) => void;
}

export const GuaranteeClaimModal: React.FC<GuaranteeClaimModalProps> = ({
  lang,
  isOpen,
  onClose,
  userBookings,
  onSubmitClaim,
}) => {
  if (!isOpen) return null;
  const t = translations[lang];

  const [bookingRef, setBookingRef] = useState(userBookings[0]?.id || 'DSR-88421');
  const [issueType, setIssueType] = useState<'rework_needed' | 'timeliness' | 'property_care' | 'billing_inquiry'>('rework_needed');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    const matchedBooking = userBookings.find((b) => b.id === bookingRef);

    const newClaim: GuaranteeClaim = {
      id: `CLM-${Math.floor(1000 + Math.random() * 9000)}`,
      bookingRef: bookingRef.trim(),
      serviceName: matchedBooking?.serviceName || 'Residential Maintenance',
      issueType,
      description: description.trim(),
      status: 'investigating',
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      resolutionNoteEn: 'Senior HVAC inspector assigned to contact customer within 2 hours.',
      resolutionNoteAr: 'تم تكليف كبير المهندسين للتواصل هاتفياً خلال ساعتين وتنسيق زيارة فورية.',
    };

    onSubmitClaim(newClaim);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#E6E3DC] overflow-hidden animate-modal-in p-6 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-[#E6E3DC] pb-3">
          <div>
            <span className="text-[11px] font-bold text-[#0F5132] uppercase tracking-wider">
              {t.guarantee.badge}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-[#11181C]">
              {t.guarantee.claimModalTitle}
            </h3>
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
              {t.guarantee.claimSubmitted}
            </h4>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-xs text-[#4B5563]">
              {t.guarantee.claimModalDesc}
            </p>

            {/* Booking Ref */}
            <div className="space-y-1 text-xs">
              <label className="font-semibold text-[#4B5563]">
                {t.guarantee.bookingRef}
              </label>
              {userBookings.length > 0 ? (
                <select
                  value={bookingRef}
                  onChange={(e) => setBookingRef(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
                >
                  {userBookings.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.id} — {b.serviceName} ({b.date})
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  required
                  type="text"
                  value={bookingRef}
                  onChange={(e) => setBookingRef(e.target.value)}
                  placeholder="e.g. DSR-88421"
                  className="w-full px-3 py-2 bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
                />
              )}
            </div>

            {/* Issue Type */}
            <div className="space-y-1 text-xs">
              <label className="font-semibold text-[#4B5563]">
                {t.guarantee.issueType}
              </label>
              <select
                value={issueType}
                onChange={(e) => setIssueType(e.target.value as any)}
                className="w-full px-3 py-2 bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
              >
                <option value="rework_needed">{t.guarantee.issueRework}</option>
                <option value="timeliness">{t.guarantee.issueTimeliness}</option>
                <option value="property_care">{t.guarantee.issuePropertyCare}</option>
                <option value="billing_inquiry">{t.guarantee.issueBilling}</option>
              </select>
            </div>

            {/* Description */}
            <div className="space-y-1 text-xs">
              <label className="font-semibold text-[#4B5563]">
                {t.guarantee.description}
              </label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe what occurred (e.g. AC compressor started buzzing again 4 days after service visit)..."
                className="w-full px-3 py-2 bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
              />
            </div>

            <div className="pt-2 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs text-[#4B5563] hover:text-[#11181C]"
              >
                {t.bookingModal.back}
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-bold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-xl transition-colors shadow-xs"
              >
                {t.guarantee.submitClaim}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
