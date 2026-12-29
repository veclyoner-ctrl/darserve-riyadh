/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import {
  Language,
  SaudiCityId,
  ServiceCategory,
  ServiceItem,
  Professional,
  Booking,
  Review,
  ToastMessage,
  UserSubscription,
  ProApplication,
  GuaranteeClaim,
  SavedAddress,
  AppNotification,
} from './types';
import {
  SAUDI_CITIES,
  INITIAL_SERVICES,
  INITIAL_PROFESSIONALS,
  INITIAL_REVIEWS,
  INITIAL_BOOKINGS,
  INITIAL_USER_SUBSCRIPTIONS,
  INITIAL_SAVED_ADDRESSES,
  INITIAL_NOTIFICATIONS,
} from './data/mockData';
import { translations } from './data/translations';

// Components
import { OfferCountdownBanner } from './components/OfferCountdownBanner';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeTicker } from './components/MarqueeTicker';
import { BenefitStrip } from './components/BenefitStrip';
import { InstantMatchSection } from './components/InstantMatchSection';
import { ServicesSection } from './components/ServicesSection';
import { BeforeAfterSlider } from './components/BeforeAfterSlider';
import { VideoShowcaseSection } from './components/VideoShowcaseSection';
import { CostEstimatorSection } from './components/CostEstimatorSection';
import { SubscriptionsSection } from './components/SubscriptionsSection';
import { EmergencyBanner } from './components/EmergencyBanner';
import { NeighborhoodFavoritesSection } from './components/NeighborhoodFavoritesSection';
import { DistrictsSection } from './components/DistrictsSection';
import { ProfessionalsSection } from './components/ProfessionalsSection';
import { GuaranteeSection } from './components/GuaranteeSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { AppDownloadSection } from './components/AppDownloadSection';
import { StickyMobileBar } from './components/StickyMobileBar';
import { Footer } from './components/Footer';

// Modals
import { CitySelectorModal } from './components/CitySelectorModal';
import { BookingModal } from './components/BookingModal';
import { DashboardModal } from './components/DashboardModal';
import { ProfessionalModal } from './components/ProfessionalModal';
import { ReviewModal } from './components/ReviewModal';
import { JoinProModal } from './components/JoinProModal';
import { GuaranteeClaimModal } from './components/GuaranteeClaimModal';
import { AccountModal } from './components/AccountModal';
import { NotificationDrawer } from './components/NotificationDrawer';
import { TipProModal } from './components/TipProModal';
import { PolicyModal } from './components/PolicyModal';
import { VideoModal } from './components/VideoModal';
import { ChatWidget } from './components/ChatWidget';
import { Toast } from './components/Toast';

export default function App() {
  // 1. Language & RTL state
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('darserve_lang');
    return (saved === 'en' || saved === 'ar') ? saved : 'en';
  });

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    localStorage.setItem('darserve_lang', lang);
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  // 2. Active Saudi City state
  const [currentCityId, setCurrentCityId] = useState<SaudiCityId>(() => {
    const saved = localStorage.getItem('darserve_city') as SaudiCityId;
    return saved && SAUDI_CITIES.some((c) => c.id === saved) ? saved : 'riyadh';
  });

  const currentCity = SAUDI_CITIES.find((c) => c.id === currentCityId) || SAUDI_CITIES[0];

  const handleSelectCity = (cityId: SaudiCityId) => {
    setCurrentCityId(cityId);
    localStorage.setItem('darserve_city', cityId);
    const newCity = SAUDI_CITIES.find((c) => c.id === cityId) || SAUDI_CITIES[0];
    setSelectedDistrictId(newCity.districts[0]?.id || '');
    addToast(
      lang === 'ar' ? 'تم تغيير المدينة' : 'City Changed',
      lang === 'ar' ? `تم تفعيل تغطية ${newCity.nameAr} بنجاح.` : `Switched active service area to ${newCity.nameEn}.`,
      'info'
    );
  };

  // 3. Persistent Data (localStorage)
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('darserve_bookings');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_BOOKINGS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('darserve_bookings', JSON.stringify(bookings));
    } catch (e) {
      console.error(e);
    }
  }, [bookings]);

  const [reviews, setReviews] = useState<Review[]>(() => {
    try {
      const saved = localStorage.getItem('darserve_reviews');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_REVIEWS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('darserve_reviews', JSON.stringify(reviews));
    } catch (e) {
      console.error(e);
    }
  }, [reviews]);

  const [subscriptions, setSubscriptions] = useState<UserSubscription[]>(() => {
    try {
      const saved = localStorage.getItem('darserve_subscriptions');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_USER_SUBSCRIPTIONS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('darserve_subscriptions', JSON.stringify(subscriptions));
    } catch (e) {
      console.error(e);
    }
  }, [subscriptions]);

  const [proApplications, setProApplications] = useState<ProApplication[]>(() => {
    try {
      const saved = localStorage.getItem('darserve_pro_apps');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('darserve_pro_apps', JSON.stringify(proApplications));
    } catch (e) {
      console.error(e);
    }
  }, [proApplications]);

  const [guaranteeClaims, setGuaranteeClaims] = useState<GuaranteeClaim[]>(() => {
    try {
      const saved = localStorage.getItem('darserve_claims');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem('darserve_claims', JSON.stringify(guaranteeClaims));
    } catch (e) {
      console.error(e);
    }
  }, [guaranteeClaims]);

  const [savedAddresses, setSavedAddresses] = useState<SavedAddress[]>(() => {
    try {
      const saved = localStorage.getItem('darserve_addresses');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_SAVED_ADDRESSES;
  });

  useEffect(() => {
    try {
      localStorage.setItem('darserve_addresses', JSON.stringify(savedAddresses));
    } catch (e) {
      console.error(e);
    }
  }, [savedAddresses]);

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    try {
      const saved = localStorage.getItem('darserve_notifs');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_NOTIFICATIONS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('darserve_notifs', JSON.stringify(notifications));
    } catch (e) {
      console.error(e);
    }
  }, [notifications]);

  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('darserve_favs');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return ['pro-tariq', 'pro-sarah'];
  });

  useEffect(() => {
    try {
      localStorage.setItem('darserve_favs', JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      addToast(
        exists ? (lang === 'ar' ? 'تمت الإزالة من المفضلة' : 'Removed from Favorites') : (lang === 'ar' ? 'تمت الإضافة للمفضلة' : 'Added to Favorites'),
        exists ? (lang === 'ar' ? 'تمت إزالة الفني من قائمتك المفضلة.' : 'Specialist removed from your favorites.') : (lang === 'ar' ? 'تم حفظ الفني في قائمتك المفضلة.' : 'Specialist saved to your favorites.'),
        'info'
      );
      return next;
    });
  };

  // 4. Professionals & Services
  const [professionals, setProfessionals] = useState<Professional[]>(INITIAL_PROFESSIONALS);

  // 5. Search & Filter State
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('all');
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>(currentCity.districts[0]?.id || 'al-olaya');
  const [searchKeyword, setSearchKeyword] = useState<string>('');

  // 6. Modals & Dialogs State
  const [citySelectorOpen, setCitySelectorOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingPreselectedService, setBookingPreselectedService] = useState<ServiceItem | null>(null);
  const [bookingPreselectedPro, setBookingPreselectedPro] = useState<Professional | null>(null);
  const [isEmergencyBooking, setIsEmergencyBooking] = useState(false);

  const [dashboardModalOpen, setDashboardModalOpen] = useState(false);
  const [proModalItem, setProModalItem] = useState<Professional | null>(null);

  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [reviewTargetPro, setReviewTargetPro] = useState<Professional | null>(null);
  const [reviewTargetBooking, setReviewTargetBooking] = useState<Booking | null>(null);

  const [joinProOpen, setJoinProOpen] = useState(false);
  const [claimModalOpen, setClaimModalOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const [notifDrawerOpen, setNotifDrawerOpen] = useState(false);
  const [tipBooking, setTipBooking] = useState<Booking | null>(null);
  const [policyType, setPolicyType] = useState<'terms' | 'privacy' | 'guaranteePolicy' | null>(null);

  // Video Modal State
  const [videoModalData, setVideoModalData] = useState<{
    isOpen: boolean;
    title: string;
    videoUrl: string;
    poster: string;
  }>({
    isOpen: false,
    title: '',
    videoUrl: '',
    poster: '',
  });

  const [chatOpen, setChatOpen] = useState(false);
  const [chatProName, setChatProName] = useState<string | undefined>(undefined);
  const [chatBookingRef, setChatBookingRef] = useState<string | undefined>(undefined);

  // 7. Toast Notification System
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = (title: string, message: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = `toast-${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Handlers
  const handleHeroSearch = (keyword: string, districtId: string, category: ServiceCategory) => {
    setSearchKeyword(keyword);
    if (districtId) setSelectedDistrictId(districtId);
    if (category) setSelectedCategory(category);
  };

  const handleStartBooking = (service?: ServiceItem, pro?: Professional, isEmergency = false) => {
    setBookingPreselectedService(service || null);
    setBookingPreselectedPro(pro || null);
    setIsEmergencyBooking(isEmergency);
    setBookingModalOpen(true);
  };

  const handleBookingCreated = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
    addToast(
      lang === 'ar' ? 'تم تأكيد حجزك بنجاح' : 'Booking Confirmed!',
      lang === 'ar'
        ? `رقم الحجز: ${newBooking.id} لموعد ${newBooking.date}. تم حجز فني معتمد.`
        : `Booking reference ${newBooking.id} confirmed for ${newBooking.date}.`,
      'success'
    );
  };

  const handleRescheduleBooking = (bookingId: string, newDate: string, newSlot: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, date: newDate, timeSlot: newSlot, status: 'rescheduled' } : b))
    );
    addToast(
      lang === 'ar' ? 'تم تعديل الموعد بنجاح' : 'Appointment Rescheduled',
      lang === 'ar' ? `الموعد الجديد للحجز ${bookingId}: ${newDate} (${newSlot})` : `New time for ${bookingId}: ${newDate} (${newSlot})`,
      'info'
    );
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    );
    addToast(
      lang === 'ar' ? 'تم إلغاء الحجز' : 'Booking Cancelled',
      lang === 'ar' ? `تم إلغاء الحجز رقم ${bookingId}. يمكنك إعادة الحجز في أي وقت.` : `Booking ${bookingId} has been cancelled.`,
      'warning'
    );
  };

  const handleRebook = (booking: Booking) => {
    const srv = INITIAL_SERVICES.find((s) => s.id === booking.serviceId) || INITIAL_SERVICES[0];
    const pro = professionals.find((p) => p.id === booking.professionalId);
    setDashboardModalOpen(false);
    handleStartBooking(srv, pro, booking.isEmergency);
    addToast(
      lang === 'ar' ? 'جاري إعادة الحجز' : 'Rebooking Service',
      lang === 'ar' ? `تم تحميل تفاصيل ${booking.serviceName} للحجز المباشر.` : `Loaded ${booking.serviceName} with preferred specialist.`,
      'info'
    );
  };

  const handleSendTip = (bookingId: string, amount: number) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, tipAmount: (b.tipAmount || 0) + amount } : b))
    );
    addToast(
      lang === 'ar' ? 'تم إرسال الإكرامية' : 'Tip Sent!',
      lang === 'ar' ? `تم تحويل ${amount} ر.س إلى حساب الفني تقديراً لخدمته.` : `Sent ${amount} SAR tip to the specialist.`,
      'success'
    );
  };

  const handleSubscribePlan = (newSub: UserSubscription) => {
    setSubscriptions((prev) => [newSub, ...prev]);
    addToast(
      lang === 'ar' ? 'تم تفعيل الاشتراك بنجاح' : 'Subscription Active!',
      lang === 'ar' ? `تم تفعيل ${newSub.planName} مع جدول الصيانة الدورية.` : `Subscribed to ${newSub.planName}.`,
      'success'
    );
  };

  const handleCancelSubscription = (subId: string) => {
    setSubscriptions((prev) =>
      prev.map((s) => (s.id === subId ? { ...s, status: 'cancelled' } : s))
    );
    addToast(
      lang === 'ar' ? 'تم إلغاء الاشتراك' : 'Subscription Cancelled',
      lang === 'ar' ? 'لن يتم تجديد الباقة في الدورة القادمة.' : 'Subscription will not auto-renew.',
      'info'
    );
  };

  const handleProApplication = (app: ProApplication) => {
    setProApplications((prev) => [app, ...prev]);
    addToast(
      lang === 'ar' ? 'تم استلام طلبك بنجاح' : 'Partner Application Logged',
      lang === 'ar' ? 'سيتواصل معك فريق التأهيل خلال 48 ساعة.' : 'Onboarding team will reach out within 48 hours.',
      'success'
    );
  };

  const handleSubmitGuaranteeClaim = (claim: GuaranteeClaim) => {
    setGuaranteeClaims((prev) => [claim, ...prev]);
    addToast(
      lang === 'ar' ? 'تم تسجيل مطالبة الضمان' : 'Guarantee Claim Filed',
      lang === 'ar' ? 'تم تكليف كبير المهندسين لمراجعة الحالة.' : 'Senior quality inspector assigned.',
      'success'
    );
  };

  const handleSubmitReview = (newReview: Review, bookingId?: string) => {
    setReviews((prev) => [newReview, ...prev]);

    if (newReview.professionalId) {
      setProfessionals((prev) =>
        prev.map((p) => {
          if (p.id === newReview.professionalId) {
            const nextCount = p.reviewCount + 1;
            const nextRating = Number(((p.rating * p.reviewCount + newReview.rating) / nextCount).toFixed(2));
            return {
              ...p,
              reviewCount: nextCount,
              rating: nextRating,
            };
          }
          return p;
        })
      );
    }

    if (bookingId) {
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, reviewed: true } : b))
      );
    }

    addToast(
      lang === 'ar' ? 'شكراً لتقييمك!' : 'Review Published!',
      lang === 'ar' ? 'تم نشر مراجعتك بنجاح في ملف الفني.' : 'Your verified review has been published.',
      'success'
    );
  };

  const handleOpenChatWithPro = (proName: string, bookingRef: string) => {
    setChatProName(proName);
    setChatBookingRef(bookingRef);
    setChatOpen(true);
  };

  const handleBookWithEstimate = (service: ServiceItem, unitCount: number, isEmergency: boolean) => {
    handleStartBooking(service, undefined, isEmergency);
  };

  const openVideoModal = (title: string, videoUrl: string, poster: string) => {
    setVideoModalData({
      isOpen: true,
      title,
      videoUrl,
      poster,
    });
  };

  const unreadNotifsCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#11181C] selection:bg-[#0F5132] selection:text-white flex flex-col font-body pb-14 md:pb-0">
      
      {/* Toast notification overlay */}
      <Toast toasts={toasts} onDismiss={dismissToast} />

      {/* Limited-time Countdown Offer Banner */}
      <OfferCountdownBanner
        lang={lang}
        onCodeCopied={() => {
          addToast(
            lang === 'ar' ? 'تم نسخ الكوبون!' : 'Code Copied!',
            lang === 'ar' ? 'كود RIYADH20 جاهز للاستخدام بخصم 20%.' : 'Promo code RIYADH20 copied for 20% discount.',
            'success'
          );
        }}
      />

      {/* Top Bar Navigation */}
      <Navbar
        lang={lang}
        onToggleLang={toggleLanguage}
        currentCity={currentCity}
        onOpenCitySelector={() => setCitySelectorOpen(true)}
        bookingCount={bookings.filter((b) => b.status === 'confirmed' || b.status === 'in_progress').length}
        unreadNotifsCount={unreadNotifsCount}
        onOpenBookings={() => setDashboardModalOpen(true)}
        onOpenNotifications={() => setNotifDrawerOpen(true)}
        onOpenAccount={() => setAccountModalOpen(true)}
        onOpenJoinPro={() => setJoinProOpen(true)}
        onOpenBookingModal={() => handleStartBooking()}
        onOpenEmergency={() => handleStartBooking(undefined, undefined, true)}
      />

      <main className="flex-1">
        {/* 1. Hero Section with Live Video & Floating Ticker */}
        <HeroSection
          lang={lang}
          currentCity={currentCity}
          onOpenCitySelector={() => setCitySelectorOpen(true)}
          onSearch={handleHeroSearch}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          onOpenEmergency={() => handleStartBooking(undefined, undefined, true)}
          onGoToInstantMatch={() => {
            const el = document.getElementById('instant-match');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenVideoTour={() => {
            openVideoModal(
              lang === 'ar' ? 'فيديو: كيف تعمل دار سيرف في المملكة' : 'How DarServe Works Across Saudi Arabia',
              'https://assets.mixkit.co/videos/preview/mixkit-modern-interior-design-of-a-living-room-42861-large.mp4',
              '/src/assets/images/hero_riyadh_home_1798566808773.jpg'
            );
          }}
        />

        {/* 2. Marquee Ticker of Supported Districts & Services */}
        <MarqueeTicker lang={lang} />

        {/* 3. 5-Pillar Clear Benefit Strip */}
        <BenefitStrip lang={lang} />

        {/* 4. Instant Match in 60s */}
        <InstantMatchSection
          lang={lang}
          currentCity={currentCity}
          services={INITIAL_SERVICES}
          professionals={professionals}
          onInstantMatchBook={handleBookingCreated}
        />

        {/* 5. Core Services Section */}
        <ServicesSection
          lang={lang}
          services={INITIAL_SERVICES}
          selectedCategory={selectedCategory}
          onSelectCategory={(cat) => setSelectedCategory(cat)}
          searchFilter={searchKeyword}
          onClearSearch={() => setSearchKeyword('')}
          onBookService={(srv) => handleStartBooking(srv)}
        />

        {/* 6. Interactive Before / After Slider Comparison */}
        <BeforeAfterSlider lang={lang} />

        {/* 7. Field Video Showcase & Customer Stories */}
        <VideoShowcaseSection
          lang={lang}
          onOpenVideoModal={openVideoModal}
          onBookService={(cat) => handleStartBooking()}
        />

        {/* 8. Cost Guide & Price Estimator Calculator */}
        <CostEstimatorSection
          lang={lang}
          services={INITIAL_SERVICES}
          onBookWithEstimate={handleBookWithEstimate}
        />

        {/* 9. Subscriptions & Recurring Bundles */}
        <SubscriptionsSection
          lang={lang}
          currentCity={currentCity}
          activeSubscriptions={subscriptions}
          onSubscribePlan={handleSubscribePlan}
          onCancelSub={handleCancelSubscription}
        />

        {/* 10. 24/7 Priority Emergency Banner */}
        <EmergencyBanner
          lang={lang}
          onBookEmergency={() => handleStartBooking(undefined, undefined, true)}
        />

        {/* 11. Neighborhood Favorites */}
        <NeighborhoodFavoritesSection
          lang={lang}
          currentCity={currentCity}
          activeDistrictId={selectedDistrictId}
          professionals={professionals}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onBookPro={(pro) => handleStartBooking(undefined, pro)}
          onViewPro={(pro) => setProModalItem(pro)}
        />

        {/* 12. City Districts Coverage Grid */}
        <DistrictsSection
          lang={lang}
          currentCity={currentCity}
          selectedDistrictId={selectedDistrictId}
          onSelectDistrict={(id) => {
            setSelectedDistrictId(id);
            const prosEl = document.getElementById('professionals');
            if (prosEl) prosEl.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 13. Verified Professionals Grid */}
        <ProfessionalsSection
          lang={lang}
          professionals={professionals}
          selectedCategory={selectedCategory}
          selectedDistrictId={selectedDistrictId}
          onSelectProForBooking={(pro) => handleStartBooking(undefined, pro)}
          onViewProDetails={(pro) => setProModalItem(pro)}
        />

        {/* 14. The DarServe 30-Day Golden Guarantee & Claims */}
        <GuaranteeSection
          lang={lang}
          claims={guaranteeClaims}
          userBookings={bookings}
          onOpenClaimModal={() => setClaimModalOpen(true)}
        />

        {/* 15. How It Works Section */}
        <HowItWorksSection
          lang={lang}
          onOpenBookingModal={() => handleStartBooking()}
        />

        {/* 16. Verified Testimonials */}
        <TestimonialsSection lang={lang} reviews={reviews} />

        {/* 17. Frequently Asked Questions */}
        <FaqSection lang={lang} />

        {/* 18. Mobile App Download Showcase */}
        <AppDownloadSection
          lang={lang}
          onAppDownloadClick={() => {
            addToast(
              lang === 'ar' ? 'تطبيق دار سيرف' : 'DarServe Mobile App',
              lang === 'ar' ? 'رابط التحميل المباشر جاهز على متجر التطبيقات السعودي.' : 'Direct download link is available on the Saudi App Store & Google Play.',
              'info'
            );
          }}
        />
      </main>

      {/* Expanded Marketplace Footer */}
      <Footer
        lang={lang}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
        onSelectCity={(cityId) => handleSelectCity(cityId)}
        onOpenJoinPro={() => setJoinProOpen(true)}
        onOpenPolicy={(type) => setPolicyType(type)}
      />

      {/* Sticky Mobile Book Now bar (<15% viewport height cap) */}
      <StickyMobileBar
        lang={lang}
        onOpenBooking={() => handleStartBooking()}
        onGoToInstantMatch={() => {
          const el = document.getElementById('instant-match');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Floating Chat Concierge */}
      <ChatWidget
        lang={lang}
        isOpen={chatOpen}
        onToggle={() => setChatOpen(!chatOpen)}
        activeProName={chatProName}
        activeBookingRef={chatBookingRef}
        onNewMessageNotify={(text) => {
          if (!chatOpen) {
            addToast(
              lang === 'ar' ? 'رسالة جديدة من الفني' : 'New Specialist Message',
              text,
              'info'
            );
          }
        }}
      />

      {/* MODALS */}
      {/* City Selector Modal */}
      <CitySelectorModal
        lang={lang}
        isOpen={citySelectorOpen}
        onClose={() => setCitySelectorOpen(false)}
        selectedCityId={currentCityId}
        onSelectCity={handleSelectCity}
      />

      {/* Multi-step Booking & Demo Checkout Modal */}
      <BookingModal
        lang={lang}
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        preSelectedService={bookingPreselectedService}
        preSelectedPro={bookingPreselectedPro}
        preSelectedDistrictId={selectedDistrictId}
        isEmergencyDefault={isEmergencyBooking}
        savedAddresses={savedAddresses}
        currentCity={currentCity}
        onBookingSuccess={handleBookingCreated}
        onOpenChatWithPro={handleOpenChatWithPro}
        onOpenDashboard={() => setDashboardModalOpen(true)}
      />

      {/* My Bookings & Subscriptions Management Dashboard Modal */}
      <DashboardModal
        lang={lang}
        isOpen={dashboardModalOpen}
        onClose={() => setDashboardModalOpen(false)}
        bookings={bookings}
        subscriptions={subscriptions}
        onRescheduleBooking={handleRescheduleBooking}
        onCancelBooking={handleCancelBooking}
        onRebook={handleRebook}
        onOpenTipModal={(b) => setTipBooking(b)}
        onOpenChatWithPro={handleOpenChatWithPro}
        onOpenReviewModal={(b) => {
          const pro = professionals.find((p) => p.id === b.professionalId) || professionals[0];
          setReviewTargetPro(pro);
          setReviewTargetBooking(b);
          setReviewModalOpen(true);
        }}
        onCancelSubscription={handleCancelSubscription}
        onOpenNewBooking={() => handleStartBooking()}
      />

      {/* Professional Profile & Reviews Modal */}
      <ProfessionalModal
        lang={lang}
        pro={proModalItem}
        reviews={reviews}
        onClose={() => setProModalItem(null)}
        onBookPro={(pro) => handleStartBooking(undefined, pro)}
        onOpenLeaveReview={(pro) => {
          setReviewTargetPro(pro);
          setReviewTargetBooking(null);
          setReviewModalOpen(true);
        }}
      />

      {/* Customer Review Modal */}
      <ReviewModal
        lang={lang}
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        targetPro={reviewTargetPro}
        targetBooking={reviewTargetBooking}
        onSubmitReview={handleSubmitReview}
      />

      {/* Join as a Pro Application Modal */}
      <JoinProModal
        lang={lang}
        isOpen={joinProOpen}
        onClose={() => setJoinProOpen(false)}
        onSubmitApplication={handleProApplication}
        existingApplication={proApplications[0] || null}
      />

      {/* Guarantee Claim Submission Modal */}
      <GuaranteeClaimModal
        lang={lang}
        isOpen={claimModalOpen}
        onClose={() => setClaimModalOpen(false)}
        userBookings={bookings}
        onSubmitClaim={handleSubmitGuaranteeClaim}
      />

      {/* Account & Settings Panel Modal */}
      <AccountModal
        lang={lang}
        isOpen={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        currentCity={currentCity}
        savedAddresses={savedAddresses}
        onAddAddress={(addr) => setSavedAddresses((prev) => [addr, ...prev])}
        onDeleteAddress={(id) => setSavedAddresses((prev) => prev.filter((a) => a.id !== id))}
        onSetDefaultAddress={(id) => setSavedAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })))}
        onNotificationUpdate={(msg) => addToast('Profile Saved', msg, 'success')}
      />

      {/* Notification Drawer */}
      <NotificationDrawer
        lang={lang}
        isOpen={notifDrawerOpen}
        onClose={() => setNotifDrawerOpen(false)}
        notifications={notifications}
        onMarkAllAsRead={() => {
          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
          addToast(lang === 'ar' ? 'تم قراءة جميع التنبيهات' : 'All Read', '', 'info');
        }}
      />

      {/* Tip Pro Modal */}
      <TipProModal
        lang={lang}
        isOpen={!!tipBooking}
        onClose={() => setTipBooking(null)}
        booking={tipBooking}
        onSendTip={handleSendTip}
      />

      {/* Fullscreen Video Modal */}
      <VideoModal
        isOpen={videoModalData.isOpen}
        onClose={() => setVideoModalData((prev) => ({ ...prev, isOpen: false }))}
        title={videoModalData.title}
        videoUrl={videoModalData.videoUrl}
        poster={videoModalData.poster}
      />

      {/* In-App Policy Modal (Terms, Privacy, Guarantee) */}
      <PolicyModal
        lang={lang}
        isOpen={!!policyType}
        type={policyType}
        onClose={() => setPolicyType(null)}
      />

    </div>
  );
}
