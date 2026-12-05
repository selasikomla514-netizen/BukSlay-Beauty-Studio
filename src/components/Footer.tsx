import React from 'react';
import { MessageSquare, Phone, Mail, MapPin, Instagram, Facebook } from 'lucide-react';
import { SalonInfo, buildGeneralEnquiryUrl } from '../data/salonData';
import { PageId } from './Header';
import { RevealSection, StaggerGroup, StaggerItem } from './MotionPrimitives';

interface FooterProps {
  setActivePage: (page: PageId) => void;
  salonInfo: SalonInfo;
}

export const Footer: React.FC<FooterProps> = ({ setActivePage, salonInfo }) => {
  const handleNav = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1A1A1A] text-[#EEEEEE] pt-16 pb-12 border-t border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerGroup staggerDelay={0.07} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#2A2A2A]">
          {/* Col 1 & 2: Brand Information */}
          <StaggerItem yOffset={16} className="lg:col-span-2 space-y-4">
            <span className="font-serif text-3xl font-semibold tracking-tight text-white block">
              {salonInfo.name}
            </span>
            <p className="text-xs text-[#999999] leading-relaxed max-w-sm">
              {salonInfo.tagline}. Elevating women’s beauty and protective styling in Tamale, Northern Ghana with unhurried craftsmanship, scalp-first health, and transparent pricing.
            </p>
            <div className="pt-2 flex items-center gap-3">
              <a
                href={salonInfo.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-btn w-8 h-8 rounded-full bg-[#2A2A2A] hover:bg-[#7A1F2B] text-white flex items-center justify-center"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={salonInfo.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-btn w-8 h-8 rounded-full bg-[#2A2A2A] hover:bg-[#7A1F2B] text-white flex items-center justify-center"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={salonInfo.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-btn w-8 h-8 rounded-full bg-[#2A2A2A] hover:bg-[#7A1F2B] text-white flex items-center justify-center text-xs font-bold"
                aria-label="TikTok"
              >
                Tk
              </a>
              <a
                href={buildGeneralEnquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-btn w-8 h-8 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white flex items-center justify-center"
                aria-label="WhatsApp"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
              </a>
            </div>
          </StaggerItem>

          {/* Col 3: Navigation */}
          <StaggerItem yOffset={16} className="space-y-3">
            <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.18em] text-white block">
              Navigation
            </span>
            <ul className="space-y-2 text-xs text-[#AAAAAA]">
              <li><button onClick={() => handleNav('home')} className="hover:text-white hover:translate-x-0.5 transition-all duration-200">Home</button></li>
              <li><button onClick={() => handleNav('styles')} className="hover:text-white hover:translate-x-0.5 transition-all duration-200">Styles & Braids</button></li>
              <li><button onClick={() => handleNav('wigs')} className="hover:text-white hover:translate-x-0.5 transition-all duration-200">Wigs & Installs</button></li>
              <li><button onClick={() => handleNav('nails')} className="hover:text-white hover:translate-x-0.5 transition-all duration-200">Nail Treatments</button></li>
              <li><button onClick={() => handleNav('makeup')} className="hover:text-white hover:translate-x-0.5 transition-all duration-200">Makeup Artistry</button></li>
              <li><button onClick={() => handleNav('gallery')} className="hover:text-white hover:translate-x-0.5 transition-all duration-200">Photo Gallery</button></li>
              <li><button onClick={() => handleNav('about')} className="hover:text-white hover:translate-x-0.5 transition-all duration-200">About Salon</button></li>
              <li><button onClick={() => handleNav('contact')} className="hover:text-white hover:translate-x-0.5 transition-all duration-200">Contact Us</button></li>
            </ul>
          </StaggerItem>

          {/* Col 4: Studio Hours */}
          <StaggerItem yOffset={16} className="space-y-3">
            <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.18em] text-white block">
              Opening Hours
            </span>
            <div className="space-y-2 text-xs text-[#AAAAAA]">
              <div>
                <p className="text-white font-medium">Monday – Friday</p>
                <p>{salonInfo.openingHours.weekdays.replace('Monday – Friday: ', '')}</p>
              </div>
              <div>
                <p className="text-white font-medium">Saturday</p>
                <p>{salonInfo.openingHours.saturday.replace('Saturday: ', '')}</p>
              </div>
              <div>
                <p className="text-white font-medium">Sunday</p>
                <p className="text-[#CBB5A0]">{salonInfo.openingHours.sunday.replace('Sunday: ', '')}</p>
              </div>
            </div>
          </StaggerItem>

          {/* Col 5: Location & WhatsApp */}
          <StaggerItem yOffset={16} className="space-y-3">
            <span className="font-ui text-[11px] font-semibold uppercase tracking-[0.18em] text-white block">
              Contact & Location
            </span>
            <div className="space-y-2.5 text-xs text-[#AAAAAA]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#7A1F2B] shrink-0 mt-0.5" />
                <span>{salonInfo.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#7A1F2B] shrink-0" />
                <a href={`tel:${salonInfo.phoneRaw}`} className="hover:text-white transition-colors duration-200">
                  {salonInfo.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                <a href={buildGeneralEnquiryUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors duration-200">
                  WhatsApp: {salonInfo.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#7A1F2B] shrink-0" />
                <a href={`mailto:${salonInfo.email}`} className="hover:text-white transition-colors duration-200">
                  {salonInfo.email}
                </a>
              </div>
            </div>
          </StaggerItem>
        </StaggerGroup>

        {/* Bottom Bar with Developer Credit */}
        <RevealSection yOffset={10} delay={0.1} className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#888888]">
          <p>© {new Date().getFullYear()} {salonInfo.name}. All rights reserved.</p>
          <p>
            Designed by <span className="text-white font-medium">Selasi Ephraim</span>
          </p>
        </RevealSection>
      </div>
    </footer>
  );
};
