export type Language = 'en' | 'ar';

export type SaudiCityId = 'riyadh' | 'jeddah' | 'dammam' | 'makkah' | 'madinah' | 'khobar';

export interface SaudiCityInfo {
  id: SaudiCityId;
  nameEn: string;
  nameAr: string;
  regionEn: string;
  regionAr: string;
  coverageNoteEn: string;
  coverageNoteAr: string;
  activeProsCount: number;
  avgArrivalMins: number;
  districts: DistrictInfo[];
}

export type ServiceCategory =
  | 'all'
  | 'ac'
  | 'cleaning'
  | 'deep_cleaning'
  | 'plumbing'
  | 'electrical'
  | 'emergency';

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  nameEn: string;
  nameAr: string;
  descriptionEn: string;
  descriptionAr: string;
  basePrice: number; // in SAR
  durationMinutes: number;
  image: string;
  popular?: boolean;
  emergencyAvailable?: boolean;
  featuresEn: string[];
  featuresAr: string[];
}

export interface Review {
  id: string;
  userName: string;
  userDistrict: string;
  rating: number;
  date: string;
  commentEn: string;
  commentAr: string;
  serviceId?: string;
  professionalId?: string;
}

export interface Professional {
  id: string;
  nameEn: string;
  nameAr: string;
  titleEn: string;
  titleAr: string;
  category: ServiceCategory;
  rating: number;
  reviewCount: number;
  jobsCompleted: number;
  hourlyRate: number; // in SAR
  avatar: string;
  languages: string[];
  verified: boolean;
  yearsExperience: number;
  cityId: SaudiCityId;
  districtsCovered: string[];
  bioEn: string;
  bioAr: string;
  availableToday: boolean;
  availableWeekend: boolean;
  skills: string[];
  neighborsHiredCount?: Record<string, number>; // e.g. { 'hittin': 84, 'al-olaya': 112 }
}

export interface DistrictInfo {
  id: string;
  cityId: SaudiCityId;
  nameEn: string;
  nameAr: string;
  zone: string;
  zoneAr: string;
  activePros: number;
  avgArrivalMinutes: number;
}

export type BookingStatus = 'confirmed' | 'in_progress' | 'completed' | 'cancelled' | 'rescheduled';

export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  category: ServiceCategory;
  professionalId: string;
  professionalName: string;
  date: string;
  timeSlot: string;
  customerName: string;
  customerPhone: string;
  cityId?: SaudiCityId;
  district: string;
  address: string;
  notes?: string;
  basePrice: number;
  addonPrice: number;
  discountAmount: number;
  promoCode?: string;
  vatAmount: number;
  totalPrice: number;
  paymentMethod: 'mada' | 'apple_pay' | 'card' | 'cash';
  status: BookingStatus;
  createdAt: string;
  isEmergency?: boolean;
  reviewed?: boolean;
  tipAmount?: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'support' | 'professional';
  senderName: string;
  text: string;
  timestamp: string;
  bookingRef?: string;
}

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type?: 'success' | 'info' | 'warning';
}

// Subscriptions & Bundles
export interface SubscriptionPlan {
  id: string;
  nameEn: string;
  nameAr: string;
  taglineEn: string;
  taglineAr: string;
  category: ServiceCategory;
  pricePerMonth: number; // SAR
  originalPricePerMonth: number;
  discountPercentage: number;
  frequencyEn: string;
  frequencyAr: string;
  featuresEn: string[];
  featuresAr: string[];
  popular?: boolean;
}

export interface UserSubscription {
  id: string;
  planId: string;
  planName: string;
  status: 'active' | 'cancelled';
  pricePerMonth: number;
  startDate: string;
  nextBillingDate: string;
  renewalCount: number;
  cityId: SaudiCityId;
  district: string;
}

// Join as a Pro
export interface ProApplication {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  cityId: SaudiCityId;
  trade: string;
  yearsExperience: number;
  languages: string[];
  iqamaOrLicense: string;
  notes: string;
  status: 'pending_review' | 'document_verified' | 'approved';
  submittedAt: string;
}

// DarServe Guarantee Claims
export interface GuaranteeClaim {
  id: string;
  bookingRef: string;
  serviceName: string;
  issueType: 'rework_needed' | 'timeliness' | 'property_care' | 'billing_inquiry';
  description: string;
  status: 'received' | 'investigating' | 'engineer_dispatched' | 'resolved';
  submittedAt: string;
  resolutionNoteEn?: string;
  resolutionNoteAr?: string;
}

// Saved Addresses
export interface SavedAddress {
  id: string;
  title: string; // e.g., 'Home', 'Villa', 'Office'
  cityId: SaudiCityId;
  district: string;
  street: string;
  buildingOrVilla: string;
  isDefault: boolean;
}

// Notifications
export interface AppNotification {
  id: string;
  titleEn: string;
  titleAr: string;
  messageEn: string;
  messageAr: string;
  date: string;
  read: boolean;
  type: 'booking' | 'reminder' | 'offer' | 'guarantee';
}

// Cost Calculator Guide
export interface ProjectGuide {
  id: string;
  titleEn: string;
  titleAr: string;
  category: ServiceCategory;
  readTimeMins: number;
  summaryEn: string;
  summaryAr: string;
  checklistEn: string[];
  checklistAr: string[];
  recommendedServiceId: string;
}
