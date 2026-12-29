import React, { useState } from 'react';
import { Language, ProApplication, SaudiCityInfo } from '../types';
import { translations } from '../data/translations';
import { SAUDI_CITIES } from '../data/mockData';
import { X, ShieldCheck, CheckCircle2, UserCheck, Briefcase, Award } from 'lucide-react';

interface JoinProModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  onSubmitApplication: (app: ProApplication) => void;
  existingApplication: ProApplication | null;
}

export const JoinProModal: React.FC<JoinProModalProps> = ({
  lang,
  isOpen,
  onClose,
  onSubmitApplication,
  existingApplication,
}) => {
  if (!isOpen) return null;
  const t = translations[lang];

  const [fullName, setFullName] = useState(existingApplication?.fullName || '');
  const [phone, setPhone] = useState(existingApplication?.phone || '055 892 4110');
  const [email, setEmail] = useState(existingApplication?.email || 'pro.contractor@saudi.sa');
  const [cityId, setCityId] = useState(existingApplication?.cityId || 'riyadh');
  const [trade, setTrade] = useState(existingApplication?.trade || 'hvac');
  const [experienceYears, setExperienceYears] = useState(existingApplication?.yearsExperience || 6);
  const [languages, setLanguages] = useState(existingApplication?.languages.join(', ') || 'Arabic, English');
  const [licenseNumber, setLicenseNumber] = useState(existingApplication?.iqamaOrLicense || '1089204918');
  const [notes, setNotes] = useState(existingApplication?.notes || '');
  const [submitted, setSubmitted] = useState(!!existingApplication);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const app: ProApplication = {
      id: existingApplication?.id || `APP-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      cityId: cityId as any,
      trade,
      yearsExperience: Number(experienceYears),
      languages: languages.split(',').map((s) => s.trim()).filter(Boolean),
      iqamaOrLicense: licenseNumber.trim(),
      notes: notes.trim(),
      status: 'pending_review',
      submittedAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };

    onSubmitApplication(app);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#E6E3DC] overflow-hidden animate-modal-in max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#E6E3DC] flex items-center justify-between bg-[#FAFAF8]">
          <div className="space-y-0.5">
            <span className="text-[11px] font-bold text-[#0F5132] uppercase tracking-wider">
              {t.joinPro.badge}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-[#11181C]">
              {t.joinPro.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#11181C] hover:bg-[#F3F2EE]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          {submitted ? (
            <div className="text-center py-8 space-y-4 animate-fade-up">
              <div className="w-16 h-16 rounded-full bg-[#EDF4F0] text-[#0F5132] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-1">
                <h4 className="text-xl font-bold text-[#11181C]">
                  {t.joinPro.successTitle}
                </h4>
                <p className="text-xs sm:text-sm text-[#4B5563] max-w-md mx-auto">
                  {t.joinPro.successDesc}
                </p>
              </div>

              {/* Status Tracker Card */}
              <div className="p-4 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] max-w-md mx-auto text-start space-y-2.5 text-xs">
                <div className="flex justify-between font-bold text-[#11181C]">
                  <span>Application Reference:</span>
                  <span className="tabular-nums text-[#0F5132]">{existingApplication?.id || 'APP-2941'}</span>
                </div>
                <div className="flex items-center gap-2 text-[#0F5132] font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t.joinPro.currentStatus}</span>
                </div>
                <div className="pt-2 border-t border-[#E6E3DC] text-[11px] text-[#6B7280]">
                  {lang === 'ar'
                    ? 'سيتم التواصل معك عبر الواتساب لإكمال فحص الأدوات والفحص الأمني.'
                    : 'You will receive a WhatsApp message from our regional onboarding team for technical verification.'}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-xl transition-colors shadow-xs"
                >
                  {t.bookingModal.doneBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-[#4B5563]">
                {t.joinPro.subtitle}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1 text-xs">
                  <label className="font-semibold text-[#4B5563]">
                    {t.joinPro.fullName}
                  </label>
                  <input
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Fahad Al-Harbi"
                    className="w-full px-3 py-2 bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
                  />
                </div>

                <div className="space-y-1 text-xs">
                  <label className="font-semibold text-[#4B5563]">
                    {t.joinPro.phone}
                  </label>
                  <input
                    required
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132] tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1 text-xs">
                  <label className="font-semibold text-[#4B5563]">
                    {t.joinPro.city}
                  </label>
                  <select
                    value={cityId}
                    onChange={(e) => setCityId(e.target.value as any)}
                    className="w-full px-3 py-2 bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132] cursor-pointer"
                  >
                    {SAUDI_CITIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {lang === 'ar' ? c.nameAr : c.nameEn}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1 text-xs">
                  <label className="font-semibold text-[#4B5563]">
                    {t.joinPro.trade}
                  </label>
                  <select
                    value={trade}
                    onChange={(e) => setTrade(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132] cursor-pointer"
                  >
                    <option value="hvac">{t.joinPro.tradeHvac}</option>
                    <option value="plumbing">{t.joinPro.tradePlumbing}</option>
                    <option value="electrical">{t.joinPro.tradeElectrical}</option>
                    <option value="cleaning">{t.joinPro.tradeCleaning}</option>
                    <option value="handyman">{t.joinPro.tradeHandyman}</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1 text-xs">
                  <label className="font-semibold text-[#4B5563]">
                    {t.joinPro.experienceYears}
                  </label>
                  <input
                    required
                    type="number"
                    min="1"
                    max="40"
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(parseInt(e.target.value))}
                    className="w-full px-3 py-2 bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
                  />
                </div>

                <div className="space-y-1 text-xs">
                  <label className="font-semibold text-[#4B5563]">
                    {t.joinPro.licenseNumber}
                  </label>
                  <input
                    required
                    type="text"
                    value={licenseNumber}
                    onChange={(e) => setLicenseNumber(e.target.value)}
                    placeholder="National ID / CR / SCE ID"
                    className="w-full px-3 py-2 bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
                  />
                </div>
              </div>

              <div className="space-y-1 text-xs">
                <label className="font-semibold text-[#4B5563]">
                  {t.joinPro.notes}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Own van with manifold gauges, R410A recovery cylinder, and 5 years working in Riyadh North villas..."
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
                  className="px-6 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-xl transition-colors shadow-xs"
                >
                  {t.joinPro.submitApplication}
                </button>
              </div>
            </form>
          )}
        </div>

      </div>
    </div>
  );
};
