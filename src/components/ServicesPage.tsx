import React, { useState, useMemo } from 'react';
import { Search, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ServiceItem,
  getImageDimensions,
  buildServiceBookingUrl,
  buildGeneralEnquiryUrl
} from '../data/salonData';
import { HeroReveal, RevealSection, EDITORIAL_EASE } from './MotionPrimitives';

interface ServicesPageProps {
  services: ServiceItem[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  services,
  selectedCategory,
  setSelectedCategory,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  // Map of selected package ('workmanship' | 'full') for services that support packages
  const [selectedPackages, setSelectedPackages] = useState<{ [serviceId: string]: 'workmanship' | 'full' }>({});

  const categories = [
    { id: 'all', label: 'All Services' },
    { id: 'braids', label: 'Braids' },
    { id: 'wigs', label: 'Wigs & Installs' },
    { id: 'nails', label: 'Nails' },
    { id: 'makeup', label: 'Makeup' },
  ];

  const filteredServices = useMemo(() => {
    return services.filter((item) => {
      if (item.enabled === false) return false;
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [services, selectedCategory, searchQuery]);

  const handleBookService = (service: ServiceItem) => {
    if (service.hasPackages) {
      const pkg = selectedPackages[service.id] || 'workmanship';
      const label = pkg === 'workmanship' ? 'Workmanship Only' : 'Full Package (Hair Included)';
      window.open(buildServiceBookingUrl(service.name, label), '_blank', 'noopener,noreferrer');
    } else {
      window.open(buildServiceBookingUrl(service.name), '_blank', 'noopener,noreferrer');
    }
  };

  const handleTogglePackage = (serviceId: string, pkg: 'workmanship' | 'full') => {
    setSelectedPackages((prev) => ({ ...prev, [serviceId]: pkg }));
  };

  return (
    <div className="pt-8 pb-24 space-y-12">
      {/* Page Title & Philosophy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center space-y-2">
          <HeroReveal delay={0.03} yOffset={12}>
            <span className="font-ui text-[11px] uppercase tracking-[0.25em] font-semibold text-[#7A1F2B] block">
              OUR SERVICES & PRICING
            </span>
          </HeroReveal>
          <HeroReveal delay={0.1} yOffset={18}>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1A1A]">
              Beauty Services Menu
            </h1>
          </HeroReveal>
          <HeroReveal delay={0.17} yOffset={14}>
            <p className="text-xs sm:text-sm text-[#777777] max-w-lg mx-auto">
              All prices listed in Ghana Cedis (GH₵). Tap any service to book your appointment directly with our stylists via WhatsApp.
            </p>
          </HeroReveal>
        </div>

        {/* Search Field */}
        <HeroReveal delay={0.22} yOffset={12}>
          <div className="mt-8 max-w-md mx-auto relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-[#999999]" />
            <input
              type="text"
              placeholder="Search knotless, stitch, wigs, acrylic, glam..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#EEEEEE] rounded-full text-xs text-[#1A1A1A] placeholder:text-[#AAAAAA] focus:outline-none focus:border-[#7A1F2B] transition-colors duration-200"
            />
          </div>
        </HeroReveal>

        {/* Category Filter Pills */}
        <HeroReveal delay={0.26} yOffset={10}>
          <div className="mt-6 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`editorial-btn font-ui px-4 py-2 rounded-full text-xs font-medium tracking-wide whitespace-nowrap shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-[#7A1F2B] text-white shadow-2xs'
                    : 'bg-white hover:bg-[#FAF3EE] text-[#555555] border border-[#EEEEEE] hover:border-[#D9C7B8]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </HeroReveal>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredServices.length === 0 ? (
          <RevealSection className="text-center py-16 bg-white rounded-2xl border border-[#EEEEEE] space-y-2">
            <h3 className="font-serif text-lg text-[#1A1A1A]">No services match your search</h3>
            <p className="text-xs text-[#777777]">Try clearing your search query or selecting a different category.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="editorial-btn mt-3 px-4 py-2 bg-[#7A1F2B] hover:bg-[#631822] text-white text-xs font-medium rounded-full"
            >
              Reset Filters
            </button>
          </RevealSection>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch w-full">
            {filteredServices.map((service, idx) => {
              const currentPkg = selectedPackages[service.id] || 'workmanship';
              const displayPrice = service.hasPackages
                ? currentPkg === 'workmanship'
                  ? service.workmanshipPriceGHC
                  : service.fullPackagePriceGHC
                : service.priceGHC;

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{
                    y: -4,
                    transition: { duration: 0.28, delay: 0, ease: EDITORIAL_EASE },
                  }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.045, 0.28),
                    ease: EDITORIAL_EASE,
                  }}
                  className="bg-white rounded-2xl border border-[#EEEEEE] hover:border-[#7A1F2B] hover:shadow-[0_16px_36px_-18px_rgba(26,26,26,0.14)] transition-[border-color,box-shadow] duration-300 p-4 flex flex-col justify-between h-full w-full min-w-0 overflow-hidden group"
                >
                  <div className="min-w-0 w-full">
                    {/* Image */}
                    <div className="relative w-full aspect-[4/3] shrink-0 rounded-xl overflow-hidden isolate [transform:translateZ(0)] bg-[#FAF3EE] mb-4">
                      <img
                        src={service.image}
                        alt={service.name}
                        width={getImageDimensions(service.image).width}
                        height={getImageDimensions(service.image).height}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.style.opacity = '0';
                        }}
                        className={`editorial-img block w-full h-full object-cover ${service.imagePosition || 'object-top'}`}
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-3 left-3 z-10 pointer-events-none">
                        <span className="font-ui px-2.5 py-0.5 rounded-full bg-white/95 text-[10px] uppercase tracking-wider font-semibold text-[#7A1F2B] shadow-2xs">
                          {service.categoryLabel}
                        </span>
                      </div>
                    </div>

                    {/* Title & Price */}
                    <div className="space-y-1.5 mb-2 min-w-0">
                      <div className="flex items-baseline justify-between gap-2 min-w-0">
                        <h3 className="font-serif text-lg font-medium text-[#1A1A1A] group-hover:text-[#7A1F2B] transition-colors duration-300 min-w-0 break-words">
                          {service.name}
                        </h3>
                        <div className="text-right whitespace-nowrap shrink-0">
                          <span className="font-sans text-sm font-semibold text-[#7A1F2B] tabular-nums">
                            {service.startingPrice && 'from '}GH₵ {displayPrice}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-[#666666] leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    {/* Two Pricing Options for Wigs/Installs (Workmanship Only vs Full Package) */}
                    {service.hasPackages && (
                      <div className="mt-3 p-2 bg-[#FAF3EE] rounded-xl border border-[#EEEEEE] space-y-1.5 min-w-0">
                        <span className="font-ui text-[10px] uppercase font-semibold text-[#7A1F2B] block tracking-wider">
                          Package Option:
                        </span>
                        <div className="grid grid-cols-2 gap-1.5 text-[11px] min-w-0">
                          <button
                            type="button"
                            onClick={() => handleTogglePackage(service.id, 'workmanship')}
                            className={`py-1.5 px-2 rounded-lg text-center leading-snug min-w-0 transition-all duration-200 ${
                              currentPkg === 'workmanship'
                                ? 'bg-white font-semibold text-[#7A1F2B] shadow-2xs border border-[#7A1F2B]'
                                : 'text-[#666666] hover:text-[#1A1A1A]'
                            }`}
                          >
                            Workmanship Only (GH₵ {service.workmanshipPriceGHC})
                          </button>
                          <button
                            type="button"
                            onClick={() => handleTogglePackage(service.id, 'full')}
                            className={`py-1.5 px-2 rounded-lg text-center leading-snug min-w-0 transition-all duration-200 ${
                              currentPkg === 'full'
                                ? 'bg-white font-semibold text-[#7A1F2B] shadow-2xs border border-[#7A1F2B]'
                                : 'text-[#666666] hover:text-[#1A1A1A]'
                            }`}
                          >
                            Full Package (GH₵ {service.fullPackagePriceGHC})
                          </button>
                        </div>
                        <p className="text-[10px] text-[#888888]">
                          {currentPkg === 'workmanship'
                            ? 'Client brings own hair bundles/wig unit.'
                            : 'Salon supplies 100% human hair & installation.'}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Direct WhatsApp Action Button */}
                  <div className="pt-4 mt-4 border-t border-[#F5F2EF] shrink-0">
                    <button
                      onClick={() => handleBookService(service)}
                      className="editorial-btn font-ui w-full py-2.5 px-4 bg-[#7A1F2B] hover:bg-[#631822] text-white rounded-full text-[11px] font-medium tracking-[0.12em] uppercase flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#25D366] fill-current" />
                      <span>BOOK VIA WHATSAPP</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </section>

      {/* Gentle Consultation Banner */}
      <RevealSection className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FAF3EE] rounded-2xl p-6 sm:p-8 border border-[#EEEEEE] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-serif text-lg font-medium text-[#1A1A1A]">
              Need something custom or have specific hair questions?
            </h4>
            <p className="text-xs text-[#666666]">
              Chat with our creative director on WhatsApp for custom lengths, colors, or bridal schedules.
            </p>
          </div>
          <button
            onClick={() => window.open(buildGeneralEnquiryUrl(), '_blank', 'noopener,noreferrer')}
            className="editorial-btn font-ui px-6 py-2.5 bg-white hover:bg-[#F3E7DC] text-[#1A1A1A] border border-[#EEEEEE] hover:border-[#7A1F2B] rounded-full text-[11px] font-semibold tracking-[0.12em] uppercase whitespace-nowrap"
          >
            ENQUIRE ON WHATSAPP
          </button>
        </div>
      </RevealSection>
    </div>
  );
};
