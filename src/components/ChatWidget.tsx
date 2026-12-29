import React, { useState, useRef, useEffect } from 'react';
import { Language, ChatMessage } from '../types';
import { translations } from '../data/translations';
import { MessageSquare, X, Send, Bot, ShieldCheck, CornerDownLeft, Sparkles } from 'lucide-react';

interface ChatWidgetProps {
  lang: Language;
  isOpen: boolean;
  onToggle: () => void;
  activeProName?: string;
  activeBookingRef?: string;
  onNewMessageNotify: (text: string) => void;
}

export const ChatWidget: React.FC<ChatWidgetProps> = ({
  lang,
  isOpen,
  onToggle,
  activeProName,
  activeBookingRef,
  onNewMessageNotify,
}) => {
  const t = translations[lang];

  // Conversation history
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'support',
      senderName: lang === 'ar' ? 'فريق خدمة عملاء الرياض' : 'DarServe Riyadh Care',
      text:
        lang === 'ar'
          ? 'أهلاً بك في دار سيرف! كيف يمكننا مساعدتك اليوم بخصوص صيانة منزلك أو متابعة الفني؟'
          : 'Welcome to DarServe Riyadh! How may we assist you today regarding your home maintenance or assigned specialist?',
      timestamp: 'Just now',
    },
  ]);

  const [inputVal, setInputVal] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Reply simulation engine
  const simulateBotReply = (userQuery: string) => {
    setIsTyping(true);
    setTimeout(() => {
      let reply = '';
      const q = userQuery.toLowerCase();

      if (q.includes('arrive') || q.includes('وصول') || q.includes('متى') || q.includes('time')) {
        reply =
          lang === 'ar'
            ? 'الفني المعين يتبع مسار خرائط الرياض المحدث، والوقت المقدر للوصول يتراوح بين 25 إلى 35 دقيقة. سيتصل بك هاتفياً قبل الوصول.'
            : 'Your assigned specialist is on transit using real-time Riyadh GPS routing. Estimated arrival time is 25-35 minutes. You will receive a direct call 10 minutes prior.';
      } else if (q.includes('ac') || q.includes('مكيف') || q.includes('unit') || q.includes('إضافي')) {
        reply =
          lang === 'ar'
            ? 'بالتأكيد! يمكنك إضافة غسيل مكيفات إضافية للفني مباشرة عند وصوله بسعر مخفض 80 ر.س لكل وحدة إضافية بدلاً من السعر الكامل.'
            : 'Certainly! You can request the technician to service additional split AC units upon arrival at a preferential rate of 80 SAR per extra unit.';
      } else if (q.includes('tool') || q.includes('معدات') || q.includes('قطع') || q.includes('parts')) {
        reply =
          lang === 'ar'
            ? 'فنيونا يحضرون معهم معدات قياس الفريون الرقمية، أجهزة فحص القواطع الحرارية، ومضخات الغسيل الإيطالية وقطع الغيار الأصلية الأكثر طلباً.'
            : 'Our technicians arrive fully equipped with digital manifold gauges, Fluke thermal multimeters, high-pressure sanitizing washers, and common OEM fittings.';
      } else if (q.includes('vat') || q.includes('فاتورة') || q.includes('invoice') || q.includes('ضريبة')) {
        reply =
          lang === 'ar'
            ? 'تصدر دار سيرف فواتير إلكترونية متوافقة مع متطلبات هيئة الزكاة والضريبة والجمارك (ZATCA) شاملة ضريبة 15% وتصلك عبر الرسائل النصية والبريد فور الإنجاز.'
            : 'DarServe issues 100% ZATCA-compliant electronic tax invoices with 15% VAT. A PDF link is automatically generated and texted upon job completion.';
      } else {
        reply =
          lang === 'ar'
            ? 'تم استلام استفسارك وسيتم متابعته فوراً من مشرف العمليات الميداني لحيكم في الرياض.'
            : 'Your inquiry has been logged with our Riyadh regional dispatch supervisor. An engineer is reviewing your notes right now.';
      }

      const botMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        sender: activeProName ? 'professional' : 'support',
        senderName: activeProName || (lang === 'ar' ? 'مركز عمليات الرياض' : 'Riyadh Dispatch Center'),
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        bookingRef: activeBookingRef,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
      onNewMessageNotify(reply);
    }, 900);
  };

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || inputVal).trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      senderName: 'You',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    simulateBotReply(text);
  };

  return (
    <div className="fixed bottom-5 end-5 z-40">
      
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={onToggle}
          className="group relative flex items-center gap-2 px-4 py-3 bg-[#0F5132] hover:bg-[#0B3D26] text-white rounded-full shadow-lg hover:shadow-xl transition-all cursor-pointer"
          aria-label="Open In-App Support Chat"
        >
          <MessageSquare className="w-5 h-5" />
          <span className="text-xs font-bold tracking-wide hidden sm:inline">
            {lang === 'ar' ? 'محادثة المساعد وفريق الصيانة' : 'Live Concierge'}
          </span>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 absolute top-1 end-1" />
        </button>
      )}

      {/* Chat Window Container */}
      {isOpen && (
        <div className="w-[340px] sm:w-[380px] h-[520px] bg-white rounded-2xl shadow-2xl border border-[#E6E3DC] flex flex-col overflow-hidden animate-modal-in">
          
          {/* Header */}
          <div className="p-4 bg-[#11181C] text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#0F5132] text-white flex items-center justify-center font-bold text-xs">
                D
              </div>
              <div>
                <h4 className="text-xs font-bold leading-tight">
                  {activeProName ? `${activeProName}` : t.chatWidget.headerTitle}
                </h4>
                <span className="text-[10px] text-[#94A3B8] block">
                  {t.chatWidget.onlineStatus}
                </span>
              </div>
            </div>

            <button
              onClick={onToggle}
              className="p-1 rounded-lg text-[#94A3B8] hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Active Booking Context Tag */}
          {activeBookingRef && (
            <div className="px-3 py-1.5 bg-[#EDF4F0] border-b border-[#C6DFD2] text-[11px] font-semibold text-[#0F5132] flex items-center justify-between">
              <span>{lang === 'ar' ? 'مرجع الحجز:' : 'Booking Reference:'} {activeBookingRef}</span>
              <span className="text-[10px] text-[#0F5132] uppercase">Live</span>
            </div>
          )}

          {/* Messages Scroll Area */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3 bg-[#FAFAF8]">
            {messages.map((m) => {
              const isUser = m.sender === 'user';
              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div className="flex items-center gap-1.5 mb-0.5 text-[10px] text-[#6B7280]">
                    <span>{m.senderName}</span>
                    <span>· {m.timestamp}</span>
                  </div>
                  <div
                    className={`p-3 rounded-2xl text-xs max-w-[85%] leading-relaxed ${
                      isUser
                        ? 'bg-[#0F5132] text-white rounded-ee-xs'
                        : 'bg-white text-[#11181C] border border-[#E6E3DC] rounded-es-xs shadow-2xs'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-1.5 p-2 text-xs text-[#6B7280] bg-white rounded-xl border border-[#E6E3DC] w-24">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0F5132] animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#0F5132] animate-bounce delay-100" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#0F5132] animate-bounce delay-200" />
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick inquiries prompts */}
          <div className="px-3 py-2 bg-white border-t border-[#E6E3DC] space-y-1">
            <span className="text-[10px] font-semibold text-[#6B7280] block">
              {t.chatWidget.quickPrompts}
            </span>
            <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {[
                t.chatWidget.quickPrompt1,
                t.chatWidget.quickPrompt2,
                t.chatWidget.quickPrompt3,
                t.chatWidget.quickPrompt4,
              ].map((qp, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(qp)}
                  className="px-2 py-1 text-[11px] font-medium text-[#4B5563] bg-[#F3F2EE] hover:bg-[#E6E3DC] hover:text-[#11181C] rounded-md transition-colors whitespace-nowrap shrink-0"
                >
                  {qp}
                </button>
              ))}
            </div>
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-2.5 bg-white border-t border-[#E6E3DC] flex items-center gap-2"
          >
            <input
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={t.chatWidget.inputPlaceholder}
              className="flex-1 px-3 py-2 text-xs bg-[#FAFAF8] border border-[#E6E3DC] rounded-xl focus:outline-none focus:border-[#0F5132]"
            />
            <button
              type="submit"
              disabled={!inputVal.trim()}
              className="p-2 text-white bg-[#0F5132] disabled:opacity-50 hover:bg-[#0B3D26] rounded-xl transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

        </div>
      )}

    </div>
  );
};
