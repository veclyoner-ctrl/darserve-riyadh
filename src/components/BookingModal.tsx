import React, { useState, useEffect } from 'react';
import { Language, ServiceItem, Professional, Booking, SavedAddress, SaudiCityInfo } from '../types';
import { translations } from '../data/translations';
import { INITIAL_SERVICES, INITIAL_PROFESSIONALS, RIYADH_DISTRICTS } from '../data/mockData';
import {
  X,
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  CreditCard,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Tag,
  AlertCircle,
  MessageSquare,
  Check,
} from 'lucide-react';

interface BookingModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  preSelectedService?: ServiceItem | null;
  preSelectedPro?: Professional | null;
  preSelectedDistrictId?: string;
  isEmergencyDefault?: boolean;
  savedAddresses?: SavedAddress[];
  currentCity?: SaudiCityInfo;
  onBookingSuccess: (newBooking: Booking) => void;
  onOpenChatWithPro: (proName: string, bookingRef: string) => void;
  onOpenDashboard: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  lang,
  isOpen,
  onClose,
  preSelectedService,
  preSelectedPro,
  preSelectedDistrictId,
  isEmergencyDefault = false,
  savedAddresses = [],
  currentCity,
  onBookingSuccess,
  onOpenChatWithPro,
  onOpenDashboard,
}) => {
  if (!isOpen) return null;
  const t = translations[lang];

  // Wizard state: 1: Service, 2: Pro, 3: Schedule, 4: Address, 5: Payment/Review, 6: Success
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);

  // Selected Service
  const [selectedService, setSelectedService] = useState<ServiceItem>(
    preSelectedService || INITIAL_SERVICES[0]
  );
  const [addonUnits, setAddonUnits] = useState<number>(0); // e.g. extra AC unit (+80 SAR)

  // Selected Pro
  const [proMode, setProMode] = useState<'auto' | 'specific'>(preSelectedPro ? 'specific' : 'auto');
  const [selectedPro, setSelectedPro] = useState<Professional | null>(preSelectedPro || null);

  // Schedule
  const [bookingDate, setBookingDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [timeSlot, setTimeSlot] = useState<string>(
    isEmergencyDefault ? 'Immediate Urgent Dispatch (< 45 min)' : 'Morning (09:00 - 12:00)'
  );

  // Customer & Address
  const [customerName, setCustomerName] = useState('Sultan Al-Otaibi');
  const [customerPhone, setCustomerPhone] = useState('0504918234');
  const [selectedDistrict, setSelectedDistrict] = useState(
    preSelectedDistrictId || 'al-olaya'
  );
  const [addressDetails, setAddressDetails] = useState('');
  const [notes, setNotes] = useState('');

  // Payment & Promo
  const [paymentMethod, setPaymentMethod] = useState<'mada' | 'apple_pay' | 'card' | 'cash'>('mada');
  const [promoCodeInput, setPromoCodeInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoDiscountPercent, setPromoDiscountPercent] = useState<number>(0);
  const [promoError, setPromoError] = useState<string | null>(null);

  // Completed booking reference state
  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);

  // Sync props when opening modal
  useEffect(() => {
    if (preSelectedService) {
      setSelectedService(preSelectedService);
    }
    if (preSelectedPro) {
      setSelectedPro(preSelectedPro);
      setProMode('specific');
    }
    if (preSelectedDistrictId) {
      setSelectedDistrict(preSelectedDistrictId);
    }
    if (isEmergencyDefault) {
      const emg = INITIAL_SERVICES.find((s) => s.category === 'emergency');
      if (emg) setSelectedService(emg);
      setTimeSlot('Immediate Urgent Dispatch (< 45 min)');
    }
  }, [preSelectedService, preSelectedPro, preSelectedDistrictId, isEmergencyDefault]);

  // Price computations (SAR)
  const baseServicePrice = selectedService.basePrice;
  const addonCost = addonUnits * 80; // 80 SAR per additional unit/zone
  const subtotalBeforeDiscount = baseServicePrice + addonCost;
  const discountAmount = Math.round((subtotalBeforeDiscount * promoDiscountPercent) / 100);
  const taxableSubtotal = Math.max(0, subtotalBeforeDiscount - discountAmount);
  const vatAmount = Number((taxableSubtotal * 0.15).toFixed(2));
  const totalAmount = Number((taxableSubtotal + vatAmount).toFixed(2));

  // Handle promo code apply
  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError(null);
    const cleanCode = promoCodeInput.trim().toUpperCase();
    if (cleanCode === 'RIYADH20') {
      setAppliedPromo('RIYADH20');
      setPromoDiscountPercent(20);
    } else if (cleanCode === 'AHLAN') {
      setAppliedPromo('AHLAN');
      setPromoDiscountPercent(15);
    } else {
      setPromoError(t.bookingModal.promoInvalid);
    }
  };

  // Confirm booking
  const handleConfirmBooking = () => {
    // Generate clean booking ID: DSR-XXXXX
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const refId = `DSR-${randomSuffix}`;

    // Determine assigned pro
    let assignedPro = selectedPro;
    if (proMode === 'auto' || !assignedPro) {
      // Find pro matching category
      const match = INITIAL_PROFESSIONALS.find((p) => p.category === selectedService.category);
      assignedPro = match || INITIAL_PROFESSIONALS[0];
    }

    const currentDistrictObj = RIYADH_DISTRICTS.find((d) => d.id === selectedDistrict);
    const districtLabel = currentDistrictObj
      ? lang === 'ar' ? currentDistrictObj.nameAr : currentDistrictObj.nameEn
      : selectedDistrict;

    const newBooking: Booking = {
      id: refId,
      serviceId: selectedService.id,
      serviceName: lang === 'ar' ? selectedService.nameAr : selectedService.nameEn,
      category: selectedService.category,
      professionalId: assignedPro.id,
      professionalName: lang === 'ar' ? assignedPro.nameAr : assignedPro.nameEn,
      date: bookingDate,
      timeSlot,
      customerName: customerName.trim() || 'Valued Resident',
      customerPhone: customerPhone.startsWith('+966') ? customerPhone : `+966 ${customerPhone}`,
      district: districtLabel,
      address: addressDetails.trim() || `${districtLabel}, Riyadh`,
      notes: notes.trim(),
      basePrice: baseServicePrice,
      addonPrice: addonCost,
      discountAmount,
      promoCode: appliedPromo || undefined,
      vatAmount,
      totalPrice: totalAmount,
      paymentMethod,
      status: 'confirmed',
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      isEmergency: isEmergencyDefault || timeSlot.includes('Immediate'),
      reviewed: false,
    };

    setCreatedBooking(newBooking);
    onBookingSuccess(newBooking);
    setStep(6); // Success screen
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#E6E3DC] overflow-hidden animate-modal-in max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header bar */}
        <div className="p-4 sm:p-5 border-b border-[#E6E3DC] flex items-center justify-between bg-[#FAFAF8]">
          <div className="space-y-0.5">
            <span className="text-[11px] font-semibold text-[#0F5132] uppercase tracking-wider">
              {lang === 'ar' ? 'حجز دار سيرف المعتمد' : 'DarServe Verified Booking'}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-[#11181C]">
              {step === 6 ? t.bookingModal.successTitle : t.bookingModal.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#11181C] hover:bg-[#F3F2EE] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator (1 to 5) */}
        {step < 6 && (
          <div className="px-4 py-2.5 bg-[#F3F2EE] border-b border-[#E6E3DC] flex items-center justify-between text-xs overflow-x-auto no-scrollbar">
            {[
              { num: 1, label: t.bookingModal.stepService },
              { num: 2, label: t.bookingModal.stepPro },
              { num: 3, label: t.bookingModal.stepSchedule },
              { num: 4, label: t.bookingModal.stepAddress },
              { num: 5, label: t.bookingModal.stepPayment },
            ].map((s) => (
              <div
                key={s.num}
                className={`flex items-center gap-1.5 shrink-0 px-2 py-1 rounded-md font-medium ${
                  step === s.num
                    ? 'bg-white text-[#0F5132] font-bold shadow-2xs'
                    : step > s.num
                    ? 'text-[#0F5132]'
                    : 'text-[#6B7280]'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] tabular-nums ${
                    step === s.num
                      ? 'bg-[#0F5132] text-white'
                      : step > s.num
                      ? 'bg-[#EDF4F0] text-[#0F5132]'
                      : 'bg-white text-[#6B7280]'
                  }`}
                >
                  {step > s.num ? '✓' : s.num}
                </span>
                <span className="truncate max-w-[80px] sm:max-w-none">{s.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Modal Scrollable Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-5">
          
          {/* STEP 1: SERVICE SELECTION */}
          {step === 1 && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-[#11181C]">
                {lang === 'ar' ? 'اختر الخدمة المطلوبة:' : 'Select your primary home service:'}
              </h4>

              <div className="space-y-2.5">
                {INITIAL_SERVICES.map((srv) => {
                  const isSelected = selectedService.id === srv.id;
                  return (
                    <div
                      key={srv.id}
                      onClick={() => setSelectedService(srv)}
                      className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                        isSelected
                          ? 'border-[#0F5132] bg-[#EDF4F0] shadow-xs'
                          : 'border-[#E6E3DC] bg-white hover:border-[#D1CCC1] hover:bg-[#FAFAF8]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#F3F2EE] shrink-0 border border-[#E6E3DC]">
                          <img
                            src={srv.image}
                            alt={srv.nameEn}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <h5 className="text-sm font-bold text-[#11181C]">
                            {lang === 'ar' ? srv.nameAr : srv.nameEn}
                          </h5>
                          <span className="text-xs text-[#6B7280]">
                            {srv.durationMinutes} {t.servicesSection.mins} · {t.hero.warrantyTag}
                          </span>
                        </div>
                      </div>

                      <div className="text-end shrink-0">
                        <div className="text-sm font-bold text-[#11181C] tabular-nums">
                          {srv.basePrice} {t.servicesSection.sar}
                        </div>
                        <div className="text-[10px] text-[#0F5132] font-semibold">
                          {isSelected ? '✓ ' + (lang === 'ar' ? 'محدد' : 'Selected') : ''}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Add-on optional options */}
              <div className="p-4 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] space-y-3">
                <span className="text-xs font-bold text-[#11181C] block">
                  {lang === 'ar' ? 'إضافات شائعة (اختياري):' : 'Recommended Add-ons (Optional):'}
                </span>
                
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-semibold text-[#11181C] block">
                      {lang === 'ar' ? 'وحدة مكيف إضافية / غرفة إضافية (+80 ر.س)' : 'Additional AC Unit / Room Wash (+80 SAR)'}
                    </span>
                    <span className="text-[#6B7280]">
                      {lang === 'ar' ? 'خصم 50% على الوحدات الإضافية في نفس الزيارة' : 'Multi-unit discount applied automatically'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAddonUnits(Math.max(0, addonUnits - 1))}
                      className="w-7 h-7 rounded-md border border-[#E6E3DC] bg-white text-[#11181C] font-bold flex items-center justify-center hover:bg-[#F3F2EE]"
                    >
                      -
                    </button>
                    <span className="w-6 text-center font-bold tabular-nums text-sm text-[#11181C]">
                      {addonUnits}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAddonUnits(addonUnits + 1)}
                      className="w-7 h-7 rounded-md border border-[#E6E3DC] bg-white text-[#11181C] font-bold flex items-center justify-center hover:bg-[#F3F2EE]"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: PROFESSIONAL SELECTION */}
          {step === 2 && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-[#11181C]">
                {lang === 'ar' ? 'اختر الأخصائي المفضل لديك:' : 'Choose your preferred specialist:'}
              </h4>

              {/* Option 1: Auto-assign */}
              <div
                onClick={() => {
                  setProMode('auto');
                  setSelectedPro(null);
                }}
                className={`p-4 rounded-xl border cursor-pointer transition-all flex items-start gap-3.5 ${
                  proMode === 'auto'
                    ? 'border-[#0F5132] bg-[#EDF4F0]'
                    : 'border-[#E6E3DC] bg-white hover:bg-[#FAFAF8]'
                }`}
              >
                <div className="w-5 h-5 rounded-full border-2 border-[#0F5132] flex items-center justify-center mt-0.5 shrink-0">
                  {proMode === 'auto' && <div className="w-2.5 h-2.5 rounded-full bg-[#0F5132]" />}
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#11181C]">
                      {t.bookingModal.autoAssign}
                    </span>
                  </div>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    {t.bookingModal.autoAssignDesc}
                  </p>
                </div>
              </div>

              {/* Option 2: Specific Professionals */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-semibold text-[#6B7280] block">
                  {lang === 'ar' ? 'أو اختر فني محدد بالاسم:' : 'Or choose a specific specialist by name:'}
                </span>

                <div className="space-y-2.5">
                  {INITIAL_PROFESSIONALS.map((pro) => {
                    const isSelected = proMode === 'specific' && selectedPro?.id === pro.id;
                    return (
                      <div
                        key={pro.id}
                        onClick={() => {
                          setProMode('specific');
                          setSelectedPro(pro);
                        }}
                        className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                          isSelected
                            ? 'border-[#0F5132] bg-[#EDF4F0]'
                            : 'border-[#E6E3DC] bg-white hover:bg-[#FAFAF8]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={pro.avatar}
                            alt={pro.nameEn}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-full object-cover border border-[#E6E3DC]"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-bold text-[#11181C]">
                                {lang === 'ar' ? pro.nameAr : pro.nameEn}
                              </span>
                              <span className="text-[11px] font-semibold text-amber-600 tabular-nums">
                                ★ {pro.rating}
                              </span>
                            </div>
                            <span className="text-[11px] text-[#6B7280] block">
                              {lang === 'ar' ? pro.titleAr : pro.titleEn}
                            </span>
                          </div>
                        </div>

                        <div className="text-end text-xs">
                          <span className="font-semibold text-[#11181C] tabular-nums">
                            {pro.jobsCompleted}
                          </span>
                          <span className="text-[#6B7280] text-[10px] ms-1">
                            {t.prosSection.jobs}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: SCHEDULE & TIME SLOT */}
          {step === 3 && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-[#11181C]">
                {lang === 'ar' ? 'حدد اليوم والوقت المناسب للزيارة:' : 'Select your appointment date and time window:'}
              </h4>

              {/* Date Input */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#4B5563]">
                  {t.bookingModal.selectDate}
                </label>
                <div className="relative flex items-center">
                  <Calendar className="w-4 h-4 text-[#0F5132] absolute start-3 pointer-events-none" />
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full ps-9 pe-3 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
                  />
                </div>
              </div>

              {/* Time Slots */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-semibold text-[#4B5563]">
                  {t.bookingModal.selectSlot}
                </label>

                <div className="grid grid-cols-1 gap-2.5">
                  {[
                    { id: 'Morning (09:00 - 12:00)', label: t.bookingModal.slotMorning },
                    { id: 'Afternoon (13:00 - 16:00)', label: t.bookingModal.slotAfternoon },
                    { id: 'Evening (17:00 - 20:00)', label: t.bookingModal.slotEvening },
                    { id: 'Immediate Urgent Dispatch (< 45 min)', label: t.bookingModal.slotImmediate, urgent: true },
                  ].map((slot) => {
                    const isSelected = timeSlot === slot.id;
                    return (
                      <div
                        key={slot.id}
                        onClick={() => setTimeSlot(slot.id)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                          isSelected
                            ? slot.urgent
                              ? 'border-[#9B2C2C] bg-[#FEF2F2]'
                              : 'border-[#0F5132] bg-[#EDF4F0]'
                            : 'border-[#E6E3DC] bg-white hover:bg-[#FAFAF8]'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Clock className={`w-4 h-4 ${slot.urgent ? 'text-[#9B2C2C]' : 'text-[#0F5132]'}`} />
                          <span className={`text-xs font-semibold ${slot.urgent ? 'text-[#9B2C2C]' : 'text-[#11181C]'}`}>
                            {slot.label}
                          </span>
                        </div>
                        {isSelected && (
                          <span className="text-xs font-bold text-[#0F5132]">✓</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: CONTACT & RIYADH ADDRESS */}
          {step === 4 && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-[#11181C]">
                {lang === 'ar' ? 'بيانات التواصل والعنوان السكني:' : 'Contact details and residence address:'}
              </h4>

              {/* Quick Select from Saved Addresses */}
              {savedAddresses.length > 0 && (
                <div className="space-y-1.5 p-3 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC]">
                  <span className="text-[11px] font-bold text-[#6B7280] block">
                    {lang === 'ar' ? '⚡ تعبئة سريعة من العناوين المحفوظة:' : '⚡ Quick-fill from saved addresses:'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {savedAddresses.map((addr) => (
                      <button
                        key={addr.id}
                        type="button"
                        onClick={() => {
                          setSelectedDistrict(addr.district.toLowerCase().replace(/\s+/g, '-'));
                          setAddressDetails(`${addr.street}, ${addr.buildingOrVilla}`);
                        }}
                        className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-white border border-[#E6E3DC] hover:border-[#0F5132] hover:text-[#0F5132] transition-colors cursor-pointer"
                      >
                        {addr.title} ({addr.district})
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#4B5563]">
                    {t.bookingModal.fullName}
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#4B5563]">
                    {t.bookingModal.phone}
                  </label>
                  <input
                    type="text"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder={t.bookingModal.phonePlaceholder}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132] tabular-nums"
                  />
                </div>
              </div>

              {/* District Select */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-[#4B5563]">
                  {t.bookingModal.district}
                </label>
                <div className="relative flex items-center">
                  <MapPin className="w-4 h-4 text-[#0F5132] absolute start-3 pointer-events-none" />
                  <select
                    value={selectedDistrict}
                    onChange={(e) => setSelectedDistrict(e.target.value)}
                    className="w-full ps-9 pe-3 py-2.5 text-sm bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132] cursor-pointer"
                  >
                    {RIYADH_DISTRICTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {lang === 'ar' ? d.nameAr : d.nameEn} — ({lang === 'ar' ? d.zoneAr : d.zone})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Detailed Address */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-[#4B5563]">
                  {t.bookingModal.addressDetails}
                </label>
                <input
                  type="text"
                  value={addressDetails}
                  onChange={(e) => setAddressDetails(e.target.value)}
                  placeholder={t.bookingModal.addressPlaceholder}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
                />
              </div>

              {/* Notes */}
              <div className="space-y-1">
                <label className="text-xs font-medium text-[#4B5563]">
                  {t.bookingModal.notes}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.bookingModal.notesPlaceholder}
                  className="w-full px-3 py-2 text-xs text-[#11181C] bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
                />
              </div>
            </div>
          )}

          {/* STEP 5: DEMO PAYMENT & ORDER SUMMARY */}
          {step === 5 && (
            <div className="space-y-4">
              
              {/* Demo Mode Notice */}
              <div className="p-3 bg-[#FFFBEB] border border-[#FDE68A] rounded-xl flex items-center gap-2 text-xs text-[#92400E]">
                <AlertCircle className="w-4 h-4 shrink-0 text-[#D97706]" />
                <span>{t.bookingModal.demoNotice}</span>
              </div>

              {/* Order Summary Box */}
              <div className="p-4 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] space-y-2.5">
                <h5 className="text-xs font-bold text-[#11181C] uppercase tracking-wider">
                  {t.bookingModal.orderSummary}
                </h5>

                <div className="space-y-1.5 text-xs text-[#4B5563] pt-1">
                  <div className="flex justify-between">
                    <span>{lang === 'ar' ? selectedService.nameAr : selectedService.nameEn}</span>
                    <span className="tabular-nums font-semibold text-[#11181C]">
                      {baseServicePrice} {t.servicesSection.sar}
                    </span>
                  </div>

                  {addonUnits > 0 && (
                    <div className="flex justify-between text-xs">
                      <span>{t.bookingModal.addons} ({addonUnits} units)</span>
                      <span className="tabular-nums font-semibold text-[#11181C]">
                        +{addonCost} {t.servicesSection.sar}
                      </span>
                    </div>
                  )}

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-[#0F5132] font-semibold">
                      <span>{t.bookingModal.discount} ({appliedPromo})</span>
                      <span className="tabular-nums">
                        -{discountAmount} {t.servicesSection.sar}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between text-[#6B7280] pt-1 border-t border-[#E6E3DC]">
                    <span>{t.bookingModal.vat}</span>
                    <span className="tabular-nums font-medium">
                      {vatAmount} {t.servicesSection.sar}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm font-bold text-[#11181C] pt-2 border-t border-[#E6E3DC]">
                    <span>{t.bookingModal.total}</span>
                    <span className="tabular-nums text-base text-[#0F5132]">
                      {totalAmount} {t.servicesSection.sar}
                    </span>
                  </div>
                </div>
              </div>

              {/* Promo Code Form */}
              <form onSubmit={handleApplyPromo} className="space-y-1">
                <label className="text-xs font-medium text-[#4B5563]">
                  {t.bookingModal.promoCodeLabel}
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#6B7280] absolute start-3 top-3 pointer-events-none" />
                    <input
                      type="text"
                      value={promoCodeInput}
                      onChange={(e) => setPromoCodeInput(e.target.value)}
                      placeholder={t.bookingModal.promoPlaceholder}
                      className="w-full ps-8 pe-3 py-2 text-xs bg-white border border-[#E6E3DC] rounded-lg focus:outline-none focus:border-[#0F5132]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold text-[#11181C] bg-[#F3F2EE] hover:bg-[#E6E3DC] border border-[#E6E3DC] rounded-lg transition-colors"
                  >
                    {t.bookingModal.applyPromo}
                  </button>
                </div>
                {appliedPromo && (
                  <p className="text-[11px] text-[#0F5132] font-semibold">
                    ✓ {t.bookingModal.promoSuccess}
                  </p>
                )}
                {promoError && (
                  <p className="text-[11px] text-[#9B2C2C] font-semibold">{promoError}</p>
                )}
              </form>

              {/* Payment Methods Options */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-semibold text-[#11181C]">
                  {t.bookingModal.paymentMethod}
                </label>

                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'mada', label: t.bookingModal.payMada, badge: 'Saudi Debit' },
                    { id: 'apple_pay', label: t.bookingModal.payApple, badge: 'Instant Touch' },
                    { id: 'card', label: t.bookingModal.payCard, badge: 'Visa/MC' },
                    { id: 'cash', label: t.bookingModal.payCash, badge: 'Upon Arrival' },
                  ].map((pm) => {
                    const isSelected = paymentMethod === pm.id;
                    return (
                      <div
                        key={pm.id}
                        onClick={() => setPaymentMethod(pm.id as any)}
                        className={`p-3 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
                          isSelected
                            ? 'border-[#0F5132] bg-[#EDF4F0] shadow-2xs'
                            : 'border-[#E6E3DC] bg-white hover:bg-[#FAFAF8]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#11181C]">{pm.label}</span>
                          {isSelected && <span className="text-xs font-bold text-[#0F5132]">✓</span>}
                        </div>
                        <span className="text-[10px] text-[#6B7280] mt-1">{pm.badge}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 6: CONFIRMATION STATE */}
          {step === 6 && createdBooking && (
            <div className="text-center py-6 space-y-5 animate-fade-up">
              <div className="w-14 h-14 rounded-full bg-[#EDF4F0] text-[#0F5132] flex items-center justify-center mx-auto shadow-xs">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-bold text-[#0F5132] uppercase tracking-wider">
                  {t.bookingModal.successTitle}
                </span>
                <h4 className="text-2xl font-bold text-[#11181C] tabular-nums">
                  {createdBooking.id}
                </h4>
                <p className="text-xs sm:text-sm text-[#4B5563] max-w-md mx-auto pt-1 leading-relaxed">
                  {t.bookingModal.successDesc}
                </p>
              </div>

              {/* Summary Card */}
              <div className="p-4 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] text-start text-xs space-y-2 max-w-md mx-auto">
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">{t.bookingModal.stepService}:</span>
                  <span className="font-semibold text-[#11181C]">{createdBooking.serviceName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">{t.bookingModal.stepPro}:</span>
                  <span className="font-semibold text-[#11181C]">{createdBooking.professionalName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">{t.bookingModal.selectDate}:</span>
                  <span className="font-semibold text-[#11181C] tabular-nums">
                    {createdBooking.date} ({createdBooking.timeSlot})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B7280]">{t.bookingModal.district}:</span>
                  <span className="font-semibold text-[#11181C]">{createdBooking.district}</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-[#E6E3DC] font-bold text-sm">
                  <span>{t.bookingModal.total}:</span>
                  <span className="tabular-nums text-[#0F5132]">
                    {createdBooking.totalPrice} {t.servicesSection.sar}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    onOpenDashboard();
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#11181C] bg-white hover:bg-[#F3F2EE] border border-[#E6E3DC] rounded-xl transition-colors"
                >
                  {t.bookingModal.trackBookingBtn}
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onOpenChatWithPro(createdBooking.professionalName, createdBooking.id);
                  }}
                  className="w-full sm:w-auto px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-xl transition-colors flex items-center justify-center gap-1.5 shadow-xs"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{t.bookingModal.chatWithProBtn}</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer Controls (Next / Back / Confirm) */}
        {step < 6 && (
          <div className="p-4 border-t border-[#E6E3DC] bg-[#FAFAF8] flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep((step - 1) as any)}
                className="px-4 py-2 text-xs font-semibold text-[#4B5563] hover:text-[#11181C] rounded-lg transition-colors flex items-center gap-1"
              >
                <ArrowLeft className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
                <span>{t.bookingModal.back}</span>
              </button>
            ) : (
              <div />
            )}

            {step < 5 ? (
              <button
                type="button"
                onClick={() => setStep((step + 1) as any)}
                className="px-5 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-lg transition-colors flex items-center gap-1.5 shadow-xs"
              >
                <span>{t.bookingModal.next}</span>
                <ArrowRight className={`w-3.5 h-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirmBooking}
                className="px-6 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-lg transition-all shadow-sm flex items-center gap-1.5"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{t.bookingModal.confirmAndBook}</span>
              </button>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
