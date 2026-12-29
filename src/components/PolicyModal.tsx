import React from 'react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { X, ShieldCheck, FileText, Lock } from 'lucide-react';

interface PolicyModalProps {
  lang: Language;
  isOpen: boolean;
  type: 'terms' | 'privacy' | 'guaranteePolicy' | null;
  onClose: () => void;
}

export const PolicyModal: React.FC<PolicyModalProps> = ({
  lang,
  isOpen,
  type,
  onClose,
}) => {
  if (!isOpen || !type) return null;
  const t = translations[lang];

  const titles = {
    terms: t.footer.terms,
    privacy: t.footer.privacy,
    guaranteePolicy: t.footer.guaranteePolicy,
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#E6E3DC] overflow-hidden animate-modal-in max-h-[85vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 border-b border-[#E6E3DC] flex items-center justify-between bg-[#FAFAF8]">
          <div className="flex items-center gap-2">
            {type === 'terms' ? (
              <FileText className="w-4 h-4 text-[#0F5132]" />
            ) : type === 'privacy' ? (
              <Lock className="w-4 h-4 text-[#0F5132]" />
            ) : (
              <ShieldCheck className="w-4 h-4 text-[#0F5132]" />
            )}
            <h3 className="text-base sm:text-lg font-bold text-[#11181C]">
              {titles[type]}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#6B7280] hover:text-[#11181C]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto text-xs sm:text-sm text-[#4B5563] space-y-4 leading-relaxed">
          {type === 'terms' && (
            <>
              <p>
                <strong>1. Acceptance of Terms:</strong> By accessing DarServe services across Riyadh, Jeddah, Dammam, and other Saudi municipalities, you agree to comply with Saudi Ministry of Commerce e-commerce regulations and platform terms.
              </p>
              <p>
                <strong>2. Service Bookings & Cancellations:</strong> Standard residential appointments can be cancelled or rescheduled with zero penalty up to 2 hours prior to the scheduled window via the My Bookings dashboard or in-app concierge.
              </p>
              <p>
                <strong>3. Upfront Pricing & VAT Compliance:</strong> All quoted prices in SAR are itemized with 15% ZATCA value-added tax. Technicians are prohibited from negotiating offline or requesting cash outside of the recorded platform order.
              </p>
              <p>
                <strong>4. Verified Professionals:</strong> All tradesmen undergo national civil record and Iqama status verification, background checks, and technical aptitude assessment before dispatch.
              </p>
            </>
          )}

          {type === 'privacy' && (
            <>
              <p>
                <strong>1. Information We Collect:</strong> We collect your name, mobile phone number, residential address details, and service logs strictly to coordinate technician dispatch and issue electronic tax invoices.
              </p>
              <p>
                <strong>2. Data Localization & Security:</strong> In accordance with the Saudi Personal Data Protection Law (PDPL), all customer data is processed and stored securely within certified data centers.
              </p>
              <p>
                <strong>3. Communications:</strong> We send booking confirmation SMS, technician GPS tracking links, and electronic invoices. You may customize your communication preferences anytime in Account & Settings.
              </p>
            </>
          )}

          {type === 'guaranteePolicy' && (
            <>
              <p>
                <strong>1. 30-Day Workmanship Warranty:</strong> If any serviced AC unit, electrical fixture, or plumbing pipe experiences a recurrence of the identical mechanical failure within 30 days of completion, DarServe dispatches a senior engineer to inspect and rectify the issue free of charge.
              </p>
              <p>
                <strong>2. Claim Resolution Procedure:</strong> Claims filed through our Guarantee Center are reviewed by a quality supervisor within 2 hours. If an onsite re-inspection is required, priority dispatch is arranged within 24 hours.
              </p>
              <p>
                <strong>3. Satisfaction Guarantee:</strong> If our rectification fails to resolve the agreed problem, a full refund of the labor fee is credited back to your original payment method or DarServe wallet.
              </p>
            </>
          )}
        </div>

        <div className="p-4 border-t border-[#E6E3DC] bg-[#FAFAF8] flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-xl shadow-xs"
          >
            {t.bookingModal.doneBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
