import React, { useState } from 'react';
import { Phone, MessageSquare, Mail, MapPin, Clock, ExternalLink } from 'lucide-react';
import { SalonInfo, buildContactEnquiryUrl, buildGeneralEnquiryUrl } from '../data/salonData';
import { HeroReveal, RevealSection } from './MotionPrimitives';

interface ContactPageProps {
  salonInfo: SalonInfo;
}

export const ContactPage: React.FC<ContactPageProps> = ({ salonInfo }) => {
  const [customerName, setCustomerName] = useState('');
  const [subject, setSubject] = useState('Braiding Services Inquiry');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  const handleSendWhatsAppEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setFormError('Please enter your name.');
      return;
    }
    if (!message.trim()) {
      setFormError('Please enter your enquiry message.');
      return;
    }

    setFormError('');
    const url = buildContactEnquiryUrl(customerName, subject, message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="pt-8 pb-24 space-y-16">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2">
        <HeroReveal delay={0.03} yOffset={12}>
          <span className="font-ui text-[11px] uppercase tracking-[0.25em] font-semibold text-[#7A1F2B] block">
            GET IN TOUCH
          </span>
        </HeroReveal>
        <HeroReveal delay={0.1} yOffset={18}>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1A1A]">
            Contact & Studio Location
          </h1>
        </HeroReveal>
        <HeroReveal delay={0.16} yOffset={14}>
          <p className="text-xs sm:text-sm text-[#777777] max-w-lg mx-auto">
            We’re located on Hospital Road in central Tamale. All bookings and queries are warmly received directly on WhatsApp.
          </p>
        </HeroReveal>
      </section>

      {/* Main Grid: Info + WhatsApp Enquiry Interface */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Contact & Hours */}
          <RevealSection delay={0.06} className="lg:col-span-5 space-y-6">
            {/* WhatsApp Highlight Box */}
            <div className="editorial-card bg-[#FAF3EE] rounded-2xl p-6 border border-[#EEEEEE] space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#25D366] text-white flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h3 className="font-serif text-base font-semibold text-[#1A1A1A]">
                    Primary Booking Channel
                  </h3>
                  <p className="text-xs text-[#777777]">Fastest response directly with stylists</p>
                </div>
              </div>

              <p className="text-xs text-[#555555] leading-relaxed">
                Send us a message with your preferred style and date. We will reply promptly with availability and deposit details.
              </p>

              <button
                onClick={() => window.open(buildGeneralEnquiryUrl(), '_blank', 'noopener,noreferrer')}
                className="editorial-btn font-ui w-full py-3 bg-[#7A1F2B] hover:bg-[#631822] text-white text-[11px] font-semibold tracking-[0.14em] uppercase rounded-full flex items-center justify-center gap-2"
              >
                <span>CHAT WITH US ON WHATSAPP</span>
              </button>
            </div>

            {/* Contact Details List */}
            <div className="bg-white rounded-2xl p-6 border border-[#EEEEEE] space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#7A1F2B] shrink-0 mt-1" />
                <div>
                  <span className="font-ui text-[10px] uppercase font-semibold text-[#888888] tracking-wider block">
                    Physical Studio
                  </span>
                  <p className="text-xs text-[#1A1A1A] font-medium mt-0.5">
                    {salonInfo.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#7A1F2B] shrink-0 mt-1" />
                <div>
                  <span className="font-ui text-[10px] uppercase font-semibold text-[#888888] tracking-wider block">
                    Phone / Call
                  </span>
                  <a
                    href={`tel:${salonInfo.phoneRaw}`}
                    className="text-xs text-[#1A1A1A] font-medium hover:text-[#7A1F2B] transition-colors"
                  >
                    {salonInfo.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#7A1F2B] shrink-0 mt-1" />
                <div>
                  <span className="font-ui text-[10px] uppercase font-semibold text-[#888888] tracking-wider block">
                    Email
                  </span>
                  <a
                    href={`mailto:${salonInfo.email}`}
                    className="text-xs text-[#1A1A1A] font-medium hover:text-[#7A1F2B] transition-colors"
                  >
                    {salonInfo.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2 border-t border-[#EEEEEE]">
                <Clock className="w-4 h-4 text-[#7A1F2B] shrink-0 mt-1" />
                <div className="space-y-1">
                  <span className="font-ui text-[10px] uppercase font-semibold text-[#888888] tracking-wider block">
                    Opening Hours
                  </span>
                  <p className="text-xs text-[#555555]">{salonInfo.openingHours.weekdays}</p>
                  <p className="text-xs text-[#555555]">{salonInfo.openingHours.saturday}</p>
                  <p className="text-xs text-[#777777] italic">{salonInfo.openingHours.sunday}</p>
                </div>
              </div>
            </div>
          </RevealSection>

          {/* Right Column: WhatsApp Enquiry Interface */}
          <RevealSection delay={0.14} className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-[#EEEEEE] space-y-6">
            <div>
              <span className="font-ui text-[11px] uppercase tracking-[0.25em] font-semibold text-[#7A1F2B]">
                QUICK WHATSAPP MESSAGE
              </span>
              <h3 className="font-serif text-2xl font-normal text-[#1A1A1A] mt-1">
                Send an Enquiry
              </h3>
              <p className="text-xs text-[#777777] mt-1">
                Fill in your details below. Clicking the button will format your message and open WhatsApp automatically.
              </p>
            </div>

            {formError && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
                {formError}
              </div>
            )}

            <form onSubmit={handleSendWhatsAppEnquiry} className="space-y-4">
              <div>
                <label className="font-ui block text-xs font-medium text-[#1A1A1A] uppercase tracking-wider mb-1.5">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Amina Alhassan"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#FAF3EE] border border-[#EEEEEE] rounded-xl text-xs text-[#1A1A1A] placeholder:text-[#AAAAAA] focus:outline-none focus:border-[#7A1F2B] transition-colors"
                />
              </div>

              <div>
                <label className="font-ui block text-xs font-medium text-[#1A1A1A] uppercase tracking-wider mb-1.5">
                  Enquiry Subject
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#FAF3EE] border border-[#EEEEEE] rounded-xl text-xs text-[#1A1A1A] focus:outline-none focus:border-[#7A1F2B] transition-colors"
                >
                  <option value="Braiding Services Inquiry">Braiding Services (Knotless, Stitch, Boho)</option>
                  <option value="Wig Installation & Revamp Inquiry">Wig Installation & Revamp</option>
                  <option value="Nail Treatment Inquiry">Nail Care & Extensions</option>
                  <option value="Bridal Makeup Inquiry">Bridal / Photoshoot Makeup</option>
                  <option value="General Salon Inquiry">Other / General Question</option>
                </select>
              </div>

              <div>
                <label className="font-ui block text-xs font-medium text-[#1A1A1A] uppercase tracking-wider mb-1.5">
                  Your Message *
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us what style you're looking for, your preferred date, or ask any questions..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#FAF3EE] border border-[#EEEEEE] rounded-xl text-xs text-[#1A1A1A] placeholder:text-[#AAAAAA] focus:outline-none focus:border-[#7A1F2B] transition-colors"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="editorial-btn font-ui w-full py-3.5 px-6 bg-[#7A1F2B] hover:bg-[#631822] text-white rounded-full text-[11px] font-semibold tracking-[0.14em] uppercase flex items-center justify-center gap-2 shadow-xs hover:shadow-md"
                >
                  <MessageSquare className="w-4 h-4 text-[#25D366] fill-current" />
                  <span>SEND ENQUIRY VIA WHATSAPP</span>
                </button>
                <p className="text-[11px] text-[#888888] text-center mt-2">
                  Opens WhatsApp directly on your phone or web browser with this pre-filled message.
                </p>
              </div>
            </form>
          </RevealSection>
        </div>
      </section>

      {/* Visual Map Section */}
      <RevealSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-[#EEEEEE] p-6 sm:p-8 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <span className="font-ui text-[11px] uppercase tracking-[0.25em] font-semibold text-[#7A1F2B]">
                FIND US IN TAMALE
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#1A1A1A]">
                Studio Location Map
              </h3>
              <p className="text-xs text-[#777777] mt-0.5">
                {salonInfo.location}
              </p>
            </div>

            <a
              href={salonInfo.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-btn font-ui px-5 py-2.5 bg-[#FAF3EE] hover:bg-[#F3E7DC] text-[#7A1F2B] border border-[#EEEEEE] rounded-full text-[11px] font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>GET DIRECTIONS</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Interactive Map Visual */}
          <div className="h-64 sm:h-80 rounded-xl overflow-hidden bg-[#FAF3EE] border border-[#EEEEEE] relative flex items-center justify-center">
            <svg className="w-full h-full opacity-40 stroke-[#CBB5A0]" viewBox="0 0 600 300">
              <line x1="50" y1="50" x2="550" y2="250" strokeWidth="6" stroke="#B89F88" />
              <line x1="50" y1="200" x2="550" y2="100" strokeWidth="5" stroke="#B89F88" />
              <line x1="300" y1="20" x2="300" y2="280" strokeWidth="7" stroke="#A68D77" />
              <circle cx="300" cy="150" r="50" fill="none" strokeWidth="2" strokeDasharray="4 4" />
            </svg>

            <div className="absolute flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[#7A1F2B] text-white flex items-center justify-center shadow-lg border-2 border-white">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="mt-2 px-3 py-1 bg-white rounded-md text-xs font-semibold text-[#1A1A1A] shadow-md border border-[#EEEEEE]">
                {salonInfo.name} — {salonInfo.city}
              </div>
            </div>
          </div>
        </div>
      </RevealSection>
    </div>
  );
};
