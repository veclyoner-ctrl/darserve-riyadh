import React, { useState } from 'react';
import { Language, Booking, UserSubscription } from '../types';
import { translations } from '../data/translations';
import {
  X,
  Calendar,
  Clock,
  MapPin,
  MessageSquare,
  Star,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Ban,
  ArrowRight,
  ShieldCheck,
  Heart,
  RefreshCw,
  Repeat,
} from 'lucide-react';

interface DashboardModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  bookings: Booking[];
  subscriptions: UserSubscription[];
  onRescheduleBooking: (bookingId: string, newDate: string, newSlot: string) => void;
  onCancelBooking: (bookingId: string) => void;
  onRebook: (booking: Booking) => void;
  onOpenTipModal: (booking: Booking) => void;
  onOpenChatWithPro: (proName: string, bookingRef: string) => void;
  onOpenReviewModal: (booking: Booking) => void;
  onCancelSubscription: (subId: string) => void;
  onOpenNewBooking: () => void;
}

export const DashboardModal: React.FC<DashboardModalProps> = ({
  lang,
  isOpen,
  onClose,
  bookings,
  subscriptions,
  onRescheduleBooking,
  onCancelBooking,
  onRebook,
  onOpenTipModal,
  onOpenChatWithPro,
  onOpenReviewModal,
  onCancelSubscription,
  onOpenNewBooking,
}) => {
  if (!isOpen) return null;
  const t = translations[lang];

  // Top mode: 'bookings' vs 'subscriptions'
  const [viewMode, setViewMode] = useState<'bookings' | 'subscriptions'>('bookings');

  // Bookings subfilter
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'completed' | 'cancelled'>('all');
  
  // Reschedule inline state
  const [reschedulingId, setReschedulingId] = useState<string | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState<string>(
    new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0]
  );
  const [rescheduleSlot, setRescheduleSlot] = useState<string>('Morning (09:00 - 12:00)');

  // Cancel prompt state
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const filteredBookings = bookings.filter((b) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'active') return b.status === 'confirmed' || b.status === 'in_progress' || b.status === 'rescheduled';
    if (activeTab === 'completed') return b.status === 'completed';
    if (activeTab === 'cancelled') return b.status === 'cancelled';
    return true;
  });

  const handleSaveReschedule = (bookingId: string) => {
    onRescheduleBooking(bookingId, rescheduleDate, rescheduleSlot);
    setReschedulingId(null);
  };

  const handleConfirmCancel = (bookingId: string) => {
    onCancelBooking(bookingId);
    setCancellingId(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div
        className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-[#E6E3DC] overflow-hidden animate-modal-in max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#E6E3DC] flex items-center justify-between bg-[#FAFAF8]">
          <div className="space-y-0.5">
            <h3 className="text-lg font-bold text-[#11181C]">
              {t.dashboard.title}
            </h3>
            <p className="text-xs text-[#6B7280]">
              {t.dashboard.subtitle}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#11181C] hover:bg-[#F3F2EE] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Top Segment: Single Bookings vs Subscriptions */}
        <div className="p-3 bg-white border-b border-[#E6E3DC] flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 p-1 bg-[#F3F2EE] rounded-xl text-xs font-semibold">
            <button
              type="button"
              onClick={() => setViewMode('bookings')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'bookings'
                  ? 'bg-white text-[#0F5132] shadow-2xs font-bold'
                  : 'text-[#4B5563] hover:text-[#11181C]'
              }`}
            >
              {t.dashboard.tabBookings} ({bookings.length})
            </button>
            <button
              type="button"
              onClick={() => setViewMode('subscriptions')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer flex items-center gap-1 ${
                viewMode === 'subscriptions'
                  ? 'bg-white text-[#0F5132] shadow-2xs font-bold'
                  : 'text-[#4B5563] hover:text-[#11181C]'
              }`}
            >
              <RefreshCw className="w-3 h-3" />
              <span>{t.dashboard.tabSubs} ({subscriptions.filter((s) => s.status === 'active').length})</span>
            </button>
          </div>

          {viewMode === 'bookings' && (
            <div className="hidden sm:flex items-center gap-1 text-xs">
              {[
                { id: 'all', label: 'All' },
                { id: 'active', label: 'Upcoming' },
                { id: 'completed', label: 'Completed' },
                { id: 'cancelled', label: 'Cancelled' },
              ].map((subTab) => (
                <button
                  key={subTab.id}
                  type="button"
                  onClick={() => setActiveTab(subTab.id as any)}
                  className={`px-2 py-1 rounded-md text-xs cursor-pointer ${
                    activeTab === subTab.id
                      ? 'bg-[#EDF4F0] text-[#0F5132] font-bold'
                      : 'text-[#6B7280] hover:text-[#11181C]'
                  }`}
                >
                  {subTab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Body Content */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          
          {/* SUBSCRIPTIONS VIEW */}
          {viewMode === 'subscriptions' && (
            <div className="space-y-4">
              {subscriptions.length === 0 ? (
                <div className="text-center py-12 px-4 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] space-y-2">
                  <p className="text-sm font-medium text-[#4B5563]">
                    {t.subscriptions.noActiveSubs}
                  </p>
                </div>
              ) : (
                subscriptions.map((sub) => (
                  <div
                    key={sub.id}
                    className="p-5 rounded-xl border border-[#E6E3DC] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#0F5132] tabular-nums">
                          {sub.id}
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EDF4F0] text-[#0F5132]">
                          {sub.status === 'active' ? 'Active Recurring' : 'Cancelled'}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-[#11181C]">
                        {sub.planName}
                      </h4>
                      <p className="text-xs text-[#6B7280]">
                        Coverage: {sub.district} · {t.subscriptions.nextBilling} {sub.nextBillingDate}
                      </p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                      <div className="text-base font-bold text-[#11181C] tabular-nums">
                        {sub.pricePerMonth} {t.servicesSection.sar}/mo
                      </div>
                      {sub.status === 'active' && (
                        <button
                          type="button"
                          onClick={() => onCancelSubscription(sub.id)}
                          className="px-3 py-1 text-xs text-[#9B2C2C] hover:bg-[#FEF2F2] rounded-lg transition-colors cursor-pointer"
                        >
                          {t.subscriptions.cancelSub}
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* BOOKINGS VIEW */}
          {viewMode === 'bookings' && (
            filteredBookings.length === 0 ? (
              <div className="text-center py-16 px-4 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] space-y-3">
                <p className="text-sm font-medium text-[#4B5563]">
                  {t.dashboard.noBookings}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenNewBooking();
                  }}
                  className="px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0F5132] rounded-xl hover:bg-[#0B3D26] transition-colors shadow-xs cursor-pointer"
                >
                  {t.dashboard.bookServiceNow}
                </button>
              </div>
            ) : (
              filteredBookings.map((b) => {
                const isRescheduling = reschedulingId === b.id;
                const isCancelling = cancellingId === b.id;

                return (
                  <div
                    key={b.id}
                    className="p-5 rounded-xl border border-[#E6E3DC] bg-white hover:border-[#D1CCC1] transition-all space-y-4 shadow-2xs"
                  >
                    {/* Top Bar of card */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E3DC] pb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#11181C] tabular-nums">
                          {b.id}
                        </span>
                        <span className="text-[11px] text-[#6B7280]">
                          · {b.createdAt}
                        </span>
                      </div>

                      {/* Status Badge */}
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                            b.status === 'confirmed' || b.status === 'rescheduled'
                              ? 'bg-[#EDF4F0] text-[#0F5132]'
                              : b.status === 'in_progress'
                              ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                              : b.status === 'completed'
                              ? 'bg-[#F3F2EE] text-[#374151]'
                              : 'bg-[#FEF2F2] text-[#9B2C2C]'
                          }`}
                        >
                          {b.status === 'confirmed'
                            ? t.dashboard.statusConfirmed
                            : b.status === 'rescheduled'
                            ? (lang === 'ar' ? 'تم تعديل الموعد' : 'Rescheduled')
                            : b.status === 'in_progress'
                            ? t.dashboard.statusInProgress
                            : b.status === 'completed'
                            ? t.dashboard.statusCompleted
                            : t.dashboard.statusCancelled}
                        </span>
                      </div>
                    </div>

                    {/* Booking Details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-[11px] text-[#6B7280] block">
                          {t.bookingModal.stepService}
                        </span>
                        <span className="font-bold text-sm text-[#11181C]">
                          {b.serviceName}
                        </span>
                      </div>

                      <div>
                        <span className="text-[11px] text-[#6B7280] block">
                          {t.bookingModal.stepPro}
                        </span>
                        <span className="font-semibold text-[#11181C]">
                          {b.professionalName}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 text-[#4B5563]">
                        <Calendar className="w-3.5 h-3.5 text-[#0F5132] shrink-0" />
                        <span className="tabular-nums font-medium">
                          {b.date} ({b.timeSlot})
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 text-[#4B5563]">
                        <MapPin className="w-3.5 h-3.5 text-[#0F5132] shrink-0" />
                        <span className="truncate">{b.district} — {b.address}</span>
                      </div>
                    </div>

                    {/* Price & Payment line */}
                    <div className="pt-2 border-t border-[#E6E3DC] flex items-center justify-between text-xs">
                      <div className="text-[#6B7280]">
                        <span>{t.bookingModal.paymentMethod}: </span>
                        <span className="font-semibold text-[#11181C] uppercase">
                          {b.paymentMethod.replace('_', ' ')}
                        </span>
                        {b.tipAmount && b.tipAmount > 0 && (
                          <span className="ms-2 text-rose-600 font-semibold">
                            (Tip: +{b.tipAmount} SAR)
                          </span>
                        )}
                      </div>

                      <div>
                        <span className="text-[#6B7280] me-1">{t.bookingModal.total}:</span>
                        <span className="text-sm font-bold text-[#0F5132] tabular-nums">
                          {b.totalPrice} {t.servicesSection.sar}
                        </span>
                      </div>
                    </div>

                    {/* Inline Reschedule Dialog */}
                    {isRescheduling && (
                      <div className="p-3.5 bg-[#FAFAF8] rounded-xl border border-[#D1CCC1] space-y-3 animate-fade-up">
                        <span className="text-xs font-bold text-[#11181C] block">
                          {t.dashboard.selectNewDate}
                        </span>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          <input
                            type="date"
                            min={new Date().toISOString().split('T')[0]}
                            value={rescheduleDate}
                            onChange={(e) => setRescheduleDate(e.target.value)}
                            className="px-3 py-1.5 text-xs bg-white border border-[#E6E3DC] rounded-lg focus:outline-none focus:border-[#0F5132]"
                          />

                          <select
                            value={rescheduleSlot}
                            onChange={(e) => setRescheduleSlot(e.target.value)}
                            className="px-3 py-1.5 text-xs bg-white border border-[#E6E3DC] rounded-lg focus:outline-none focus:border-[#0F5132]"
                          >
                            <option value="Morning (09:00 - 12:00)">{t.bookingModal.slotMorning}</option>
                            <option value="Afternoon (13:00 - 16:00)">{t.bookingModal.slotAfternoon}</option>
                            <option value="Evening (17:00 - 20:00)">{t.bookingModal.slotEvening}</option>
                          </select>
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setReschedulingId(null)}
                            className="px-3 py-1.5 text-xs text-[#6B7280] hover:text-[#11181C]"
                          >
                            {t.bookingModal.back}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSaveReschedule(b.id)}
                            className="px-4 py-1.5 text-xs font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-lg shadow-2xs"
                          >
                            {t.dashboard.saveReschedule}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Inline Cancel Confirmation */}
                    {isCancelling && (
                      <div className="p-3.5 bg-[#FEF2F2] rounded-xl border border-[#FECACA] space-y-2.5 animate-fade-up">
                        <div className="flex items-center gap-2 text-xs font-bold text-[#9B2C2C]">
                          <AlertTriangle className="w-4 h-4" />
                          <span>{t.dashboard.confirmCancelTitle}</span>
                        </div>
                        <p className="text-xs text-[#7F1D1D]">
                          {t.dashboard.confirmCancelDesc.replace('{id}', b.id)}
                        </p>
                        <div className="flex items-center justify-end gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => setCancellingId(null)}
                            className="px-3 py-1.5 text-xs font-medium text-[#4B5563] hover:text-[#11181C]"
                          >
                            {t.dashboard.noKeep}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleConfirmCancel(b.id)}
                            className="px-4 py-1.5 text-xs font-semibold text-white bg-[#9B2C2C] hover:bg-[#7F1D1D] rounded-lg shadow-2xs"
                          >
                            {t.dashboard.yesCancel}
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Action Buttons row */}
                    {!isRescheduling && !isCancelling && (
                      <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6E3DC]/60">
                        <div className="flex items-center gap-2">
                          {/* Chat button */}
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onOpenChatWithPro(b.professionalName, b.id);
                            }}
                            className="px-3 py-1.5 text-xs font-semibold text-[#0F5132] hover:bg-[#EDF4F0] rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>{t.dashboard.chatWithPro}</span>
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          {/* Active options: Reschedule & Cancel */}
                          {(b.status === 'confirmed' || b.status === 'rescheduled') && (
                            <>
                              <button
                                type="button"
                                onClick={() => setReschedulingId(b.id)}
                                className="px-3 py-1.5 text-xs font-medium text-[#4B5563] hover:text-[#11181C] hover:bg-[#F3F2EE] rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                              >
                                <RotateCcw className="w-3.5 h-3.5" />
                                <span>{t.dashboard.reschedule}</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => setCancellingId(b.id)}
                                className="px-3 py-1.5 text-xs font-medium text-[#9B2C2C] hover:bg-[#FEF2F2] rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                              >
                                <Ban className="w-3.5 h-3.5" />
                                <span>{t.dashboard.cancelBooking}</span>
                              </button>
                            </>
                          )}

                          {/* Completed options: Rebook, Tip, Rate & Review */}
                          {b.status === 'completed' && (
                            <>
                              <button
                                type="button"
                                onClick={() => onRebook(b)}
                                className="px-3 py-1.5 text-xs font-semibold text-[#0F5132] bg-[#EDF4F0] hover:bg-[#DDEEE4] rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                              >
                                <Repeat className="w-3.5 h-3.5" />
                                <span>{t.dashboard.rebookBtn}</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => onOpenTipModal(b)}
                                className="px-3 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                              >
                                <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                                <span>{t.dashboard.tipProBtn}</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => onOpenReviewModal(b)}
                                disabled={b.reviewed}
                                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer ${
                                  b.reviewed
                                    ? 'text-[#6B7280] bg-[#F3F2EE] cursor-default'
                                    : 'text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200'
                                }`}
                              >
                                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                                <span>
                                  {b.reviewed ? t.dashboard.alreadyReviewed : t.dashboard.rateReview}
                                </span>
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    )}

                  </div>
                );
              })
            )
          )}
        </div>

      </div>
    </div>
  );
};
