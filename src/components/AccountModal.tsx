import React, { useState } from 'react';
import { Language, SavedAddress, SaudiCityInfo } from '../types';
import { translations } from '../data/translations';
import {
  X,
  User,
  Bell,
  MapPin,
  CreditCard,
  Gift,
  Plus,
  Trash2,
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
} from 'lucide-react';

interface AccountModalProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  currentCity: SaudiCityInfo;
  savedAddresses: SavedAddress[];
  onAddAddress: (newAddr: SavedAddress) => void;
  onDeleteAddress: (addrId: string) => void;
  onSetDefaultAddress: (addrId: string) => void;
  onNotificationUpdate: (msg: string) => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  lang,
  isOpen,
  onClose,
  currentCity,
  savedAddresses,
  onAddAddress,
  onDeleteAddress,
  onSetDefaultAddress,
  onNotificationUpdate,
}) => {
  if (!isOpen) return null;
  const t = translations[lang];

  // Tabs: 'profile' | 'addresses' | 'notifications' | 'referrals'
  const [activeTab, setActiveTab] = useState<'profile' | 'addresses' | 'notifications' | 'referrals'>('profile');

  // Profile Form
  const [name, setName] = useState('Sultan Al-Otaibi');
  const [phone, setPhone] = useState('+966 50 491 8234');
  const [email, setEmail] = useState('sultan.otaibi@riyadh.sa');

  // Notification Preferences
  const [smsPref, setSmsPref] = useState(true);
  const [whatsappPref, setWhatsappPref] = useState(true);
  const [emailPref, setEmailPref] = useState(false);

  // New Address Form State
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDistrict, setNewDistrict] = useState(currentCity.districts[0]?.nameEn || 'Al Olaya');
  const [newStreet, setNewStreet] = useState('');
  const [newBuilding, setNewBuilding] = useState('');

  // Referral copy
  const [copiedCode, setCopiedCode] = useState(false);
  const referralCode = 'DAR-RIYADH-50';

  const handleCopyCode = () => {
    navigator.clipboard?.writeText(referralCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleSaveNewAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newStreet.trim()) return;

    const newAddr: SavedAddress = {
      id: `addr-${Date.now()}`,
      title: newTitle.trim(),
      cityId: currentCity.id,
      district: newDistrict,
      street: newStreet.trim(),
      buildingOrVilla: newBuilding.trim() || 'Residence',
      isDefault: savedAddresses.length === 0,
    };

    onAddAddress(newAddr);
    setIsAddingAddress(false);
    setNewTitle('');
    setNewStreet('');
    setNewBuilding('');
    onNotificationUpdate(lang === 'ar' ? 'تمت إضافة العنوان بنجاح' : 'New address saved to your profile.');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#E6E3DC] overflow-hidden animate-modal-in max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#E6E3DC] flex items-center justify-between bg-[#FAFAF8]">
          <div className="space-y-0.5">
            <h3 className="text-base sm:text-lg font-bold text-[#11181C]">
              {t.account.title}
            </h3>
            <p className="text-xs text-[#6B7280]">
              {name} · {phone}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#11181C] hover:bg-[#F3F2EE]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 pt-3 pb-2 border-b border-[#E6E3DC] bg-white flex items-center gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'profile', label: t.account.profileInfo, icon: User },
            { id: 'addresses', label: t.account.savedAddresses, icon: MapPin },
            { id: 'notifications', label: t.account.notificationPrefs, icon: Bell },
            { id: 'referrals', label: 'Referrals & Wallet', icon: Gift },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#0F5132] text-white shadow-2xs'
                    : 'bg-[#F3F2EE] text-[#4B5563] hover:text-[#11181C]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-5">
          
          {/* TAB 1: PROFILE INFO & PAYMENT METHODS */}
          {activeTab === 'profile' && (
            <div className="space-y-5">
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#11181C]">
                  {t.account.profileInfo}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1">
                    <label className="font-semibold text-[#4B5563]">Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-semibold text-[#4B5563]">Mobile (+966)</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132] tabular-nums"
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-1">
                    <label className="font-semibold text-[#4B5563]">Email for ZATCA Tax Invoices</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
                    />
                  </div>
                </div>
              </div>

              {/* Saved Payment Methods Demo */}
              <div className="pt-4 border-t border-[#E6E3DC] space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#11181C]">
                    {t.account.savedPayments}
                  </h4>
                  <span className="text-[11px] text-[#0F5132] font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>ZATCA PCI Compliant</span>
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="p-3 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <CreditCard className="w-4 h-4 text-[#0F5132]" />
                      <div>
                        <span className="font-bold text-[#11181C]">mada Debit Card ···· 8201</span>
                        <span className="text-[11px] text-[#6B7280] block">Al Rajhi Bank · Exp 08/29</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-[#0F5132] bg-[#EDF4F0] px-2 py-0.5 rounded-full">
                      Primary
                    </span>
                  </div>

                  <div className="p-3 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5">
                      <CreditCard className="w-4 h-4 text-[#4B5563]" />
                      <div>
                        <span className="font-bold text-[#11181C]">Apple Pay</span>
                        <span className="text-[11px] text-[#6B7280] block">Connected via Touch ID</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-[#6B7280]">Ready</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onNotificationUpdate(lang === 'ar' ? 'تم حفظ التعديلات' : 'Profile changes saved.');
                  }}
                  className="px-5 py-2 text-xs font-bold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-xl transition-colors shadow-xs"
                >
                  {t.account.saveChanges}
                </button>
              </div>
            </div>
          )}

          {/* TAB 2: SAVED ADDRESSES */}
          {activeTab === 'addresses' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#11181C]">
                  {t.account.savedAddresses}
                </h4>
                {!isAddingAddress && (
                  <button
                    type="button"
                    onClick={() => setIsAddingAddress(true)}
                    className="text-xs font-bold text-[#0F5132] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{t.account.addAddress}</span>
                  </button>
                )}
              </div>

              {/* Form to add address */}
              {isAddingAddress && (
                <form onSubmit={handleSaveNewAddress} className="p-4 bg-[#FAFAF8] rounded-xl border border-[#D1CCC1] space-y-3 animate-fade-up text-xs">
                  <h5 className="font-bold text-[#11181C]">New Residence Address</h5>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      required
                      type="text"
                      placeholder="Title (e.g. Summer Villa, Parents House)"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      className="px-3 py-2 bg-white border border-[#E6E3DC] rounded-lg focus:outline-none focus:border-[#0F5132]"
                    />

                    <select
                      value={newDistrict}
                      onChange={(e) => setNewDistrict(e.target.value)}
                      className="px-3 py-2 bg-white border border-[#E6E3DC] rounded-lg focus:outline-none focus:border-[#0F5132]"
                    >
                      {currentCity.districts.map((d) => (
                        <option key={d.id} value={d.nameEn}>
                          {lang === 'ar' ? d.nameAr : d.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      required
                      type="text"
                      placeholder="Street name & landmarks"
                      value={newStreet}
                      onChange={(e) => setNewStreet(e.target.value)}
                      className="px-3 py-2 bg-white border border-[#E6E3DC] rounded-lg focus:outline-none focus:border-[#0F5132]"
                    />

                    <input
                      type="text"
                      placeholder="Villa / Apt number & Gate"
                      value={newBuilding}
                      onChange={(e) => setNewBuilding(e.target.value)}
                      className="px-3 py-2 bg-white border border-[#E6E3DC] rounded-lg focus:outline-none focus:border-[#0F5132]"
                    />
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setIsAddingAddress(false)}
                      className="px-3 py-1.5 text-xs text-[#6B7280] hover:text-[#11181C]"
                    >
                      {t.bookingModal.back}
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-1.5 text-xs font-semibold text-white bg-[#0F5132] rounded-lg"
                    >
                      Save Address
                    </button>
                  </div>
                </form>
              )}

              {/* List of addresses */}
              <div className="space-y-2.5">
                {savedAddresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="p-4 rounded-xl border border-[#E6E3DC] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-[#11181C]">{addr.title}</span>
                        {addr.isDefault && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EDF4F0] text-[#0F5132]">
                            {t.account.defaultBadge}
                          </span>
                        )}
                      </div>
                      <p className="text-[#4B5563]">
                        {addr.district}, {addr.street} · {addr.buildingOrVilla}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {!addr.isDefault && (
                        <button
                          type="button"
                          onClick={() => onSetDefaultAddress(addr.id)}
                          className="px-2.5 py-1 text-xs text-[#0F5132] hover:bg-[#EDF4F0] rounded-md transition-colors"
                        >
                          {t.account.setDefault}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onDeleteAddress(addr.id)}
                        className="p-1.5 text-[#9B2C2C] hover:bg-[#FEF2F2] rounded-md transition-colors"
                        title={t.account.removeAddress}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: NOTIFICATION PREFERENCES */}
          {activeTab === 'notifications' && (
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#11181C]">
                {t.account.notificationPrefs}
              </h4>

              <div className="space-y-3 text-xs">
                <div className="p-3.5 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] flex items-center justify-between">
                  <div>
                    <span className="font-bold text-[#11181C] block">{t.account.smsAlerts}</span>
                    <span className="text-[#6B7280]">Instant SMS when specialist is en route</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={smsPref}
                    onChange={(e) => setSmsPref(e.target.checked)}
                    className="w-4 h-4 accent-[#0F5132] cursor-pointer"
                  />
                </div>

                <div className="p-3.5 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] flex items-center justify-between">
                  <div>
                    <span className="font-bold text-[#11181C] block">{t.account.whatsappAlerts}</span>
                    <span className="text-[#6B7280]">Live GPS tracker link sent to WhatsApp</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={whatsappPref}
                    onChange={(e) => setWhatsappPref(e.target.checked)}
                    className="w-4 h-4 accent-[#0F5132] cursor-pointer"
                  />
                </div>

                <div className="p-3.5 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] flex items-center justify-between">
                  <div>
                    <span className="font-bold text-[#11181C] block">{t.account.emailInvoices}</span>
                    <span className="text-[#6B7280]">PDF tax invoice sent to registered email</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={emailPref}
                    onChange={(e) => setEmailPref(e.target.checked)}
                    className="w-4 h-4 accent-[#0F5132] cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: REFERRAL & WALLET */}
          {activeTab === 'referrals' && (
            <div className="space-y-5">
              {/* Wallet Card */}
              <div className="p-5 rounded-2xl bg-[#0F5132] text-white space-y-3">
                <span className="text-[11px] font-semibold text-emerald-200 uppercase tracking-wider block">
                  {t.account.walletCredits}
                </span>
                <div className="text-3xl font-bold tabular-nums">
                  100.00 {t.servicesSection.sar}
                </div>
                <p className="text-xs text-emerald-100">
                  Can be applied automatically at checkout on any maintenance or cleaning booking.
                </p>
              </div>

              {/* Referral details */}
              <div className="p-4 bg-[#FAFAF8] rounded-xl border border-[#E6E3DC] space-y-3 text-xs">
                <h4 className="font-bold text-[#11181C]">
                  {t.account.referralTitle}
                </h4>
                <p className="text-[#4B5563] leading-relaxed">
                  {t.account.referralDesc}
                </p>

                <div className="flex items-center gap-2 pt-1">
                  <div className="px-3 py-2 bg-white border border-[#E6E3DC] rounded-xl font-bold text-[#11181C] tabular-nums flex-1 text-center">
                    {referralCode}
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="px-4 py-2 bg-[#0F5132] hover:bg-[#0B3D26] text-white font-semibold rounded-xl transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedCode ? t.account.copied : t.account.copyCode}</span>
                  </button>
                </div>

                <div className="pt-2 text-[11px] text-[#6B7280]">
                  {t.account.referralStats}
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
