import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, MessageSquare, Lock, ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SalonInfo, buildHomepageBookNowUrl, buildGeneralEnquiryUrl } from '../data/salonData';
import { EDITORIAL_EASE } from './MotionPrimitives';

export type PageId = 'home' | 'styles' | 'wigs' | 'nails' | 'makeup' | 'gallery' | 'about' | 'contact' | 'admin';

interface HeaderProps {
  activePage: PageId;
  setActivePage: (page: PageId) => void;
  salonInfo: SalonInfo;
  isAdminLoggedIn: boolean;
}

const SERVICE_CATEGORIES: { id: PageId; label: string; subtitle: string }[] = [
  { id: 'styles', label: 'Styles', subtitle: 'Braids, cornrows & hairstyling' },
  { id: 'wigs', label: 'Wigs', subtitle: 'Installations & custom units' },
  { id: 'nails', label: 'Nails', subtitle: 'Manicure, pedicure & extensions' },
  { id: 'makeup', label: 'Makeup', subtitle: 'Soft glam & bridal artistry' },
];

export const Header: React.FC<HeaderProps> = ({
  activePage,
  setActivePage,
  salonInfo,
  isAdminLoggedIn,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isServicePageActive = ['styles', 'wigs', 'nails', 'makeup'].includes(activePage);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close desktop dropdown on outside click or Escape key
  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesDropdownOpen(false);
        setMobileServicesOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navItemsBeforeServices: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
  ];

  const navItemsAfterServices: { id: PageId; label: string }[] = [
    { id: 'gallery', label: 'Gallery' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (pageId: PageId) => {
    setActivePage(pageId);
    setServicesDropdownOpen(false);
    setMobileServicesOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBookNow = () => {
    window.open(buildHomepageBookNowUrl(), '_blank', 'noopener,noreferrer');
  };

  const handleWhatsAppIcon = () => {
    window.open(buildGeneralEnquiryUrl(), '_blank', 'noopener,noreferrer');
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[#EEEEEE] transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_8px_28px_-14px_rgba(26,26,26,0.12)]'
          : 'bg-white shadow-none'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Left: Salon Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-1.5 focus:outline-none text-left group"
          >
            <span className="font-serif text-2xl font-semibold tracking-tight text-[#1A1A1A] group-hover:text-[#7A1F2B] transition-colors duration-300">
              {salonInfo.name}
            </span>
          </button>

          {/* Centre: Main Navigation (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 font-ui text-[12.5px] font-medium tracking-wide">
            {navItemsBeforeServices.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  data-active={isActive}
                  className={`nav-link-line transition-colors duration-300 py-1.5 relative whitespace-nowrap ${
                    isActive
                      ? 'text-[#7A1F2B] font-semibold'
                      : 'text-[#1A1A1A] hover:text-[#7A1F2B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}

            {/* Consolidated Services Dropdown Trigger */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setServicesDropdownOpen(true)}
              onMouseLeave={() => setServicesDropdownOpen(false)}
            >
              <button
                type="button"
                onClick={() => setServicesDropdownOpen((prev) => !prev)}
                data-active={isServicePageActive || servicesDropdownOpen}
                aria-expanded={servicesDropdownOpen}
                aria-haspopup="menu"
                className={`nav-link-line transition-colors duration-300 py-1.5 relative whitespace-nowrap inline-flex items-center gap-1 ${
                  isServicePageActive || servicesDropdownOpen
                    ? 'text-[#7A1F2B] font-semibold'
                    : 'text-[#1A1A1A] hover:text-[#7A1F2B]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesDropdownOpen ? 'rotate-180 text-[#7A1F2B]' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {servicesDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 4 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    role="menu"
                    aria-label="Service categories"
                    className="absolute left-0 top-full pt-2.5 w-64 z-50"
                  >
                    <div className="bg-white rounded-2xl border border-[#EEEEEE] shadow-[0_18px_40px_-14px_rgba(26,26,26,0.16)] py-2 overflow-hidden">
                      {SERVICE_CATEGORIES.map((category) => {
                        const isCatActive = activePage === category.id;
                        return (
                          <button
                            key={category.id}
                            type="button"
                            role="menuitem"
                            onClick={() => handleNavClick(category.id)}
                            className={`w-full text-left px-4 py-2.5 transition-colors duration-200 flex items-center justify-between group/item ${
                              isCatActive
                                ? 'bg-[#FAF3EE] text-[#7A1F2B]'
                                : 'text-[#1A1A1A] hover:bg-[#FAF3EE] hover:text-[#7A1F2B]'
                            }`}
                          >
                            <div>
                              <span
                                className={`block text-[13px] font-medium transition-colors ${
                                  isCatActive
                                    ? 'text-[#7A1F2B] font-semibold'
                                    : 'text-[#1A1A1A] group-hover/item:text-[#7A1F2B]'
                                }`}
                              >
                                {category.label}
                              </span>
                              <span className="block font-sans text-[11px] font-normal text-[#888888] mt-0.5">
                                {category.subtitle}
                              </span>
                            </div>
                            {isCatActive && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[#7A1F2B] shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navItemsAfterServices.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  data-active={isActive}
                  className={`nav-link-line transition-colors duration-300 py-1.5 relative whitespace-nowrap ${
                    isActive
                      ? 'text-[#7A1F2B] font-semibold'
                      : 'text-[#1A1A1A] hover:text-[#7A1F2B]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Burgundy Book Now + WhatsApp Icon + Admin Lock */}
          <div className="flex items-center gap-3">
            {/* WhatsApp Icon */}
            <button
              onClick={handleWhatsAppIcon}
              className="editorial-btn w-9 h-9 rounded-full bg-[#FAF3EE] hover:bg-[#F3E7DC] text-[#7A1F2B] flex items-center justify-center border border-[#EEEEEE] hover:border-[#D9C7B8]"
              title="Chat on WhatsApp"
              aria-label="Chat on WhatsApp"
            >
              <MessageSquare className="w-4 h-4 fill-current text-[#25D366]" />
            </button>

            {/* BOOK NOW Button */}
            <button
              onClick={handleBookNow}
              className="editorial-btn font-ui inline-flex items-center justify-center px-5 py-2.5 bg-[#7A1F2B] hover:bg-[#631822] text-white rounded-full font-medium text-[11px] tracking-[0.14em] uppercase shadow-xs hover:shadow-md whitespace-nowrap"
            >
              BOOK NOW
            </button>

            {/* Admin Portal Toggle */}
            <button
              onClick={() => handleNavClick('admin')}
              className={`editorial-btn p-2 rounded-full text-xs ${
                activePage === 'admin'
                  ? 'bg-[#7A1F2B] text-white'
                  : 'text-[#888888] hover:text-[#1A1A1A] hover:bg-[#FAF3EE]'
              }`}
              title={isAdminLoggedIn ? 'Admin Dashboard (Active)' : 'Salon Admin Portal'}
              aria-label="Admin Portal"
            >
              <Lock className="w-4 h-4" />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2 text-[#1A1A1A] hover:text-[#7A1F2B] transition-colors focus:outline-none"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="lg:hidden overflow-hidden bg-white border-b border-[#EEEEEE] shadow-md"
          >
            <div className="px-6 py-6">
              <nav className="flex flex-col space-y-2.5">
                {navItemsBeforeServices.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.24, delay: idx * 0.025, ease: EDITORIAL_EASE }}
                    onClick={() => handleNavClick(item.id)}
                    className={`text-left text-base font-serif py-2 border-b border-[#F7F4F0] flex items-center justify-between transition-colors ${
                      activePage === item.id
                        ? 'text-[#7A1F2B] font-semibold'
                        : 'text-[#1A1A1A] hover:text-[#7A1F2B]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {activePage === item.id && (
                      <span className="w-2 h-2 rounded-full bg-[#7A1F2B]" />
                    )}
                  </motion.button>
                ))}

                {/* Expandable Services Item for Mobile & Tablet */}
                <motion.div
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.24, delay: 0.025, ease: EDITORIAL_EASE }}
                  className="border-b border-[#F7F4F0]"
                >
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen((prev) => !prev)}
                    aria-expanded={mobileServicesOpen}
                    className={`w-full text-left text-base font-serif py-2 flex items-center justify-between transition-colors ${
                      isServicePageActive || mobileServicesOpen
                        ? 'text-[#7A1F2B] font-semibold'
                        : 'text-[#1A1A1A] hover:text-[#7A1F2B]'
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        mobileServicesOpen ? 'rotate-180 text-[#7A1F2B]' : 'text-[#777777]'
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {mobileServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pl-4 pb-2.5 pt-1 flex flex-col space-y-1">
                          {SERVICE_CATEGORIES.map((category) => {
                            const isCatActive = activePage === category.id;
                            return (
                              <button
                                key={category.id}
                                type="button"
                                onClick={() => handleNavClick(category.id)}
                                className={`text-left py-2 px-3 rounded-xl text-sm font-ui flex items-center justify-between transition-colors ${
                                  isCatActive
                                    ? 'bg-[#FAF3EE] text-[#7A1F2B] font-semibold'
                                    : 'text-[#555555] hover:bg-[#FAF3EE] hover:text-[#7A1F2B]'
                                }`}
                              >
                                <span>{category.label}</span>
                                {isCatActive && (
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#7A1F2B]" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {navItemsAfterServices.map((item, idx) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.24, delay: (idx + 2) * 0.025, ease: EDITORIAL_EASE }}
                    onClick={() => handleNavClick(item.id)}
                    className={`text-left text-base font-serif py-2 border-b border-[#F7F4F0] flex items-center justify-between transition-colors ${
                      activePage === item.id
                        ? 'text-[#7A1F2B] font-semibold'
                        : 'text-[#1A1A1A] hover:text-[#7A1F2B]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {activePage === item.id && (
                      <span className="w-2 h-2 rounded-full bg-[#7A1F2B]" />
                    )}
                  </motion.button>
                ))}

                <div className="pt-4 flex flex-col gap-2.5">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleBookNow();
                    }}
                    className="editorial-btn font-ui w-full py-3 bg-[#7A1F2B] hover:bg-[#631822] text-white text-[11px] font-semibold tracking-[0.14em] uppercase rounded-full flex items-center justify-center gap-2 shadow-xs"
                  >
                    <span>BOOK VIA WHATSAPP</span>
                  </button>

                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleNavClick('admin');
                    }}
                    className="editorial-btn w-full py-2.5 bg-[#FAF3EE] hover:bg-[#F3E7DC] text-[#7A1F2B] text-xs font-medium rounded-full flex items-center justify-center gap-2 border border-[#EEEEEE]"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>Admin Dashboard</span>
                  </button>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
