import React from 'react';
import { Language, AppNotification } from '../types';
import { translations } from '../data/translations';
import { Bell, Check, X, Calendar, Tag, ShieldCheck } from 'lucide-react';

interface NotificationDrawerProps {
  lang: Language;
  isOpen: boolean;
  onClose: () => void;
  notifications: AppNotification[];
  onMarkAllAsRead: () => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  lang,
  isOpen,
  onClose,
  notifications,
  onMarkAllAsRead,
}) => {
  if (!isOpen) return null;
  const t = translations[lang];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-2xs flex justify-end">
      <div
        className="w-full max-w-sm bg-white h-full shadow-2xl border-s border-[#E6E3DC] flex flex-col animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 border-b border-[#E6E3DC] flex items-center justify-between bg-[#FAFAF8]">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#0F5132]" />
            <h3 className="text-sm font-bold text-[#11181C]">
              {t.nav.notifications}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onMarkAllAsRead}
              className="text-[11px] font-semibold text-[#0F5132] hover:underline cursor-pointer"
            >
              Mark all read
            </button>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-[#6B7280] hover:text-[#11181C]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {notifications.length === 0 ? (
            <div className="text-center py-12 text-xs text-[#6B7280]">
              No notifications yet.
            </div>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                className={`p-3.5 rounded-xl border transition-all text-xs space-y-1.5 ${
                  !n.read
                    ? 'border-[#C6DFD2] bg-[#EDF4F0]/60'
                    : 'border-[#E6E3DC] bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5 font-bold text-[#11181C]">
                    {n.type === 'booking' ? (
                      <Calendar className="w-3.5 h-3.5 text-[#0F5132]" />
                    ) : n.type === 'offer' ? (
                      <Tag className="w-3.5 h-3.5 text-amber-600" />
                    ) : (
                      <ShieldCheck className="w-3.5 h-3.5 text-[#0F5132]" />
                    )}
                    <span>{lang === 'ar' ? n.titleAr : n.titleEn}</span>
                  </div>
                  {!n.read && (
                    <span className="w-2 h-2 rounded-full bg-[#0F5132] shrink-0" />
                  )}
                </div>

                <p className="text-[#4B5563] text-xs leading-relaxed">
                  {lang === 'ar' ? n.messageAr : n.messageEn}
                </p>

                <div className="text-[10px] text-[#6B7280]">
                  {n.date}
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
