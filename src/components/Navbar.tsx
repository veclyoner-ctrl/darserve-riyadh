import React, { useState } from 'react';
import { Language, SaudiCityInfo } from '../types';
import { translations } from '../data/translations';
import {
  Globe,
  CalendarCheck,
  Menu,
  X,
  MapPin,
  Bell,
  User,
  Heart,
  Briefcase,
  Zap,
} from 'lucide-react';

interface NavbarProps {
  lang: Language;
  onToggleLang: () => void;
  currentCity: SaudiCityInfo;
  onOpenCitySelector: () => void;
  bookingCount: number;
  unreadNotifsCount: number;
  onOpenBookings: () => void;
  onOpenNotifications: () => void;
  onOpenAccount: () => void;
  onOpenJoinPro: () => void;
  onOpenBookingModal: () => void;
  onOpenEmergency: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  currentCity,
  onOpenCitySelector,
  bookingCount,
  unreadNotifsCount,
  onOpenBookings,
  onOpenNotifications,
  onOpenAccount,
  onOpenJoinPro,
  onOpenBookingModal,
  onOpenEmergency,
}) => {
  const t = translations[lang];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAFAF8]/95 backdrop-blur-md border-b border-[#E6E3DC] transition-colors">
      {/* Top Bar Contract: 3 zones separated by gap-8 (Brand - single-line links - Primary actions) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-6 lg:gap-8">
        
        {/* Zone 1: Single text element wordmark + City Badge */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#"
            className="text-xl sm:text-2xl font-bold tracking-tight text-[#11181C] whitespace-nowrap shrink-0 flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            <span className="w-8 h-8 rounded-lg bg-[#0F5132] text-white flex items-center justify-center font-bold text-base shadow-xs">
              D
            </span>
            <span className="font-semibold text-[#11181C] tracking-tight">
              {lang === 'ar' ? 'دار سيرف' : 'DarServe'}
            </span>
          </a>

          {/* City Selector Pill Button */}
          <button
            type="button"
            onClick={onOpenCitySelector}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-[#0F5132] bg-[#EDF4F0] hover:bg-[#DDEEE4] border border-[#C6DFD2] rounded-full transition-all cursor-pointer whitespace-nowrap"
            title={t.citySelector.switchCity}
          >
            <MapPin className="w-3 h-3 text-[#0F5132]" />
            <span>{lang === 'ar' ? currentCity.nameAr : currentCity.nameEn}</span>
          </button>
        </div>

        {/* Zone 2: 4-5 single-line clean text navigation links */}
        <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-[#4B5563]">
          <a
            href="#services"
            className="hover:text-[#0F5132] transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {t.nav.services}
          </a>
          <a
            href="#instant-match"
            className="hover:text-[#0F5132] transition-colors whitespace-nowrap shrink-0 py-1 flex items-center gap-1"
          >
            <Zap className="w-3.5 h-3.5 text-[#0F5132]" />
            <span>{t.nav.instantMatch}</span>
          </a>
          <a
            href="#estimator"
            className="hover:text-[#0F5132] transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {t.nav.estimator}
          </a>
          <a
            href="#subscriptions"
            className="hover:text-[#0F5132] transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {t.nav.subscriptions}
          </a>
          <a
            href="#guarantee"
            className="hover:text-[#0F5132] transition-colors whitespace-nowrap shrink-0 py-1"
          >
            {t.nav.guarantee}
          </a>
        </nav>

        {/* Zone 3: Primary action & utilities */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          
          {/* Notification Bell */}
          <button
            type="button"
            onClick={onOpenNotifications}
            className="relative p-2 text-[#4B5563] hover:text-[#11181C] hover:bg-[#F3F2EE] rounded-lg transition-colors cursor-pointer"
            aria-label="Open notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadNotifsCount > 0 && (
              <span className="w-2 h-2 rounded-full bg-[#0F5132] absolute top-1.5 end-1.5" />
            )}
          </button>

          {/* Account Profile Trigger */}
          <button
            type="button"
            onClick={onOpenAccount}
            className="p-2 text-[#4B5563] hover:text-[#11181C] hover:bg-[#F3F2EE] rounded-lg transition-colors cursor-pointer"
            title={t.nav.account}
          >
            <User className="w-4 h-4" />
          </button>

          {/* Language Switcher */}
          <button
            type="button"
            onClick={onToggleLang}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-[#11181C] bg-white border border-[#E6E3DC] rounded-lg hover:bg-[#F3F2EE] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#0F5132]" />
            <span className="hidden sm:inline">{lang === 'en' ? 'العربية' : 'English'}</span>
          </button>

          {/* My Bookings Trigger */}
          <button
            type="button"
            onClick={onOpenBookings}
            className="relative flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#11181C] bg-white border border-[#E6E3DC] rounded-lg hover:bg-[#F3F2EE] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4 text-[#0F5132]" />
            <span className="hidden sm:inline">{t.nav.myBookings}</span>
            {bookingCount > 0 && (
              <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-bold text-white bg-[#0F5132] rounded-full tabular-nums">
                {bookingCount}
              </span>
            )}
          </button>

          {/* Primary Book CTA */}
          <button
            type="button"
            onClick={onOpenBookingModal}
            className="px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#0F5132] hover:bg-[#0B3D26] rounded-lg transition-colors shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.nav.bookNow}
          </button>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#4B5563] hover:text-[#11181C] xl:hidden rounded-lg focus:outline-none cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-[#E6E3DC] bg-[#FAFAF8] px-4 pt-3 pb-6 space-y-2 animate-fade-up">
          <nav className="flex flex-col space-y-1 text-sm font-medium text-[#4B5563]">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-[#F3F2EE] hover:text-[#0F5132]"
            >
              {t.nav.services}
            </a>
            <a
              href="#instant-match"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-[#F3F2EE] hover:text-[#0F5132]"
            >
              {t.nav.instantMatch}
            </a>
            <a
              href="#estimator"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-[#F3F2EE] hover:text-[#0F5132]"
            >
              {t.nav.estimator}
            </a>
            <a
              href="#subscriptions"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-[#F3F2EE] hover:text-[#0F5132]"
            >
              {t.nav.subscriptions}
            </a>
            <a
              href="#guarantee"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md hover:bg-[#F3F2EE] hover:text-[#0F5132]"
            >
              {t.nav.guarantee}
            </a>
          </nav>

          <div className="pt-2 border-t border-[#E6E3DC] flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenJoinPro();
              }}
              className="w-full py-2 px-3 text-xs font-semibold text-[#11181C] bg-white border border-[#E6E3DC] rounded-lg text-center"
            >
              {t.nav.joinAsPro}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEmergency();
              }}
              className="w-full py-2 px-3 text-xs font-semibold text-[#9B2C2C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg text-center"
            >
              {t.nav.emergency}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
