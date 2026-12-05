import React, { useState, useMemo } from 'react';
import {
  MessageSquare,
  Sparkles,
  Star,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Heart,
  Smile
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  SalonInfo,
  ServiceItem,
  TestimonialItem,
  DEFAULT_IMAGES,
  getImageDimensions,
  buildHomepageBookNowUrl,
  buildServiceBookingUrl
} from '../data/salonData';
import { PageId } from './Header';
import {
  RevealSection,
  HeroReveal,
  StaggerGroup,
  StaggerItem,
  ImageMaskReveal,
  EDITORIAL_EASE
} from './MotionPrimitives';

interface HomePageProps {
  setActivePage: (page: PageId) => void;
  salonInfo: SalonInfo;
  services: ServiceItem[];
  testimonials: TestimonialItem[];
  onSelectCategory: (categoryKey: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  setActivePage,
  salonInfo,
  services,
  testimonials,
  onSelectCategory,
}) => {
  const [activeTestimonialIdx, setActiveTestimonialIdx] = useState(0);

  const findServicePrice = (name: string, fallback: number) => {
    const match = services.find((s) => s.name === name);
    return match ? match.priceGHC : fallback;
  };

  const findCategoryMinPrice = (category: ServiceItem['category'], fallback: number) => {
    const matches = services.filter((s) => s.category === category && s.enabled !== false);
    if (matches.length === 0) return fallback;
    return Math.min(...matches.map((s) => s.priceGHC));
  };

  // 6 Style Book Categories matching Bukslay layout
  const styleBookCategories = useMemo(() => [
    {
      id: 'knotless',
      name: 'Knotless Braids',
      price: `from GH₵ ${findServicePrice('Knotless Braids', 280)}`,
      image: DEFAULT_IMAGES.knotlessBraids,
      imagePosition: 'object-top',
      categoryKey: 'braids',
    },
    {
      id: 'stitch',
      name: 'Stitch Braids',
      price: `from GH₵ ${findServicePrice('Stitch Braids', 220)}`,
      image: DEFAULT_IMAGES.stitchBraids,
      imagePosition: 'object-[50%_20%]',
      categoryKey: 'braids',
    },
    {
      id: 'boho',
      name: 'Boho Braids',
      price: `from GH₵ ${findServicePrice('Boho Braids', 350)}`,
      image: DEFAULT_IMAGES.bohoCurls,
      imagePosition: 'object-top',
      categoryKey: 'braids',
    },
    {
      id: 'wigs',
      name: 'Wigs & Installs',
      price: `from GH₵ ${findCategoryMinPrice('wigs', 180)}`,
      image: DEFAULT_IMAGES.customWig,
      imagePosition: 'object-top',
      categoryKey: 'wigs',
    },
    {
      id: 'nails',
      name: 'Nails & Pedicure',
      price: `from GH₵ ${findCategoryMinPrice('nails', 90)}`,
      image: DEFAULT_IMAGES.manicure,
      imagePosition: 'object-center',
      categoryKey: 'nails',
    },
    {
      id: 'makeup',
      name: 'Makeup Artistry',
      price: `from GH₵ ${findCategoryMinPrice('makeup', 180)}`,
      image: DEFAULT_IMAGES.makeup,
      imagePosition: 'object-[50%_22%]',
      categoryKey: 'makeup',
    },
  ], [services]);

  // In Season Now items (Lookbook) synced dynamically with service pricing
  const inSeasonItems = useMemo(() => [
    {
      title: 'Boho Knotless with Human Curls',
      priceGHC: findServicePrice('Boho Braids', 350),
      image: DEFAULT_IMAGES.bohoCurls,
      imagePosition: 'object-top',
      serviceName: 'Boho Braids',
    },
    {
      title: 'Precision Stitch Cornrows',
      priceGHC: findServicePrice('Stitch Braids', 220),
      image: DEFAULT_IMAGES.stitchBraids,
      imagePosition: 'object-[50%_20%]',
      serviceName: 'Stitch Braids',
    },
    {
      title: 'Bone Straight Melted Lace Install',
      priceGHC: findServicePrice('Frontal / Closure Wig Installation', 180),
      image: DEFAULT_IMAGES.frontalWig,
      imagePosition: 'object-[50%_18%]',
      serviceName: 'Frontal / Closure Wig Installation',
    },
  ], [services]);

  const handleBookViaWhatsApp = () => {
    window.open(buildHomepageBookNowUrl(), '_blank', 'noopener,noreferrer');
  };

  const handleBookStyle = (serviceName: string) => {
    window.open(buildServiceBookingUrl(serviceName), '_blank', 'noopener,noreferrer');
  };

  const publishedTestimonials = testimonials.filter((t) => t.published);
  const safeTestimonialIdx = publishedTestimonials.length > 0
    ? activeTestimonialIdx % publishedTestimonials.length
    : 0;

  const nextTestimonial = () => {
    if (publishedTestimonials.length > 0) {
      setActiveTestimonialIdx((prev) => (prev + 1) % publishedTestimonials.length);
    }
  };

  const prevTestimonial = () => {
    if (publishedTestimonials.length > 0) {
      setActiveTestimonialIdx((prev) => (prev - 1 + publishedTestimonials.length) % publishedTestimonials.length);
    }
  };

  return (
    <div className="space-y-24 md:space-y-32">
      {/* ========================================================
          SECTION 1: HERO (Split Screen)
         ======================================================== */}
      <section className="bg-white pt-10 pb-16 border-b border-[#EEEEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Text & CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <HeroReveal delay={0.04} yOffset={14}>
                <span className="font-ui text-[11px] uppercase tracking-[0.25em] font-semibold text-[#7A1F2B] block">
                  {salonInfo.heroKicker}
                </span>
              </HeroReveal>

              <HeroReveal delay={0.12} yOffset={20}>
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#1A1A1A] leading-[1.14]">
                  Beauty that feels like <span className="italic text-[#7A1F2B]">you</span>, crafted to last.
                </h1>
              </HeroReveal>

              <HeroReveal delay={0.2} yOffset={16}>
                <p className="text-base sm:text-lg text-[#555555] leading-relaxed max-w-xl font-normal">
                  {salonInfo.heroDescription}
                </p>
              </HeroReveal>

              {/* Action Buttons */}
              <HeroReveal delay={0.28} yOffset={14}>
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                  <button
                    onClick={() => {
                      setActivePage('styles');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="editorial-btn font-ui px-7 py-3.5 bg-[#7A1F2B] hover:bg-[#631822] text-white rounded-full font-medium text-[11px] tracking-[0.14em] uppercase shadow-xs hover:shadow-md text-center"
                  >
                    EXPLORE OUR SERVICES
                  </button>

                  <button
                    onClick={handleBookViaWhatsApp}
                    className="editorial-btn font-ui px-7 py-3.5 bg-white hover:bg-[#FAF3EE] text-[#1A1A1A] border border-[#EEEEEE] hover:border-[#7A1F2B] rounded-full font-medium text-[11px] tracking-[0.14em] uppercase text-center flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4 text-[#25D366] fill-current" />
                    <span>BOOK VIA WHATSAPP</span>
                  </button>
                </div>
              </HeroReveal>

              {/* Location trust marker */}
              <HeroReveal delay={0.34} yOffset={10}>
                <div className="pt-4 flex items-center gap-2 text-xs text-[#777777]">
                  <span className="w-2 h-2 rounded-full bg-[#7A1F2B]" />
                  <span>Operating in {salonInfo.city}, Northern Region • Open Mon–Sat</span>
                </div>
              </HeroReveal>
            </div>

            {/* Right Column: Hero High-Impact Image */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-[#EEEEEE] bg-[#FAF3EE] max-w-lg mx-auto lg:max-w-none shadow-xs">
                <ImageMaskReveal immediate delay={0.14}>
                  <img
                    src={DEFAULT_IMAGES.knotlessBraids}
                    alt="Beautiful knotless braids model at Bukslay Beauty Studio in Tamale"
                    width={getImageDimensions(DEFAULT_IMAGES.knotlessBraids).width}
                    height={getImageDimensions(DEFAULT_IMAGES.knotlessBraids).height}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-[450px] sm:h-[500px] object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                </ImageMaskReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          SECTION 2: FIND YOUR STYLE ("THE STYLE BOOK")
         ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="text-center max-w-xl mx-auto space-y-2 mb-10">
          <span className="font-ui text-[11px] uppercase tracking-[0.25em] font-semibold text-[#7A1F2B]">
            THE STYLE BOOK
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1A1A]">
            Find your style.
          </h2>
          <p className="text-xs sm:text-sm text-[#777777]">
            Every style shows its price upfront, so you can plan with confidence.
          </p>
        </RevealSection>

        {/* 6 Horizontal Category Cards */}
        <StaggerGroup staggerDelay={0.07} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {styleBookCategories.map((cat) => (
            <StaggerItem key={cat.id} yOffset={20} className="h-full">
              <div
                onClick={() => {
                  onSelectCategory(cat.categoryKey);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="editorial-card group cursor-pointer bg-white rounded-xl overflow-hidden border border-[#EEEEEE] hover:border-[#7A1F2B] p-2 flex flex-col text-center h-full justify-between"
              >
                <div>
                  <div className="relative h-44 rounded-lg overflow-hidden isolate [transform:translateZ(0)] bg-[#FAF3EE] mb-2.5">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      width={getImageDimensions(cat.image).width}
                      height={getImageDimensions(cat.image).height}
                      loading="lazy"
                      decoding="async"
                      className={`editorial-img w-full h-full object-cover ${cat.imagePosition}`}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h3 className="font-serif text-sm font-medium text-[#1A1A1A] group-hover:text-[#7A1F2B] transition-colors duration-300 leading-tight">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] text-[#888888] mt-1 tabular-nums font-sans">
                    {cat.price}
                  </p>
                </div>
                <span className="font-ui text-[10px] text-[#7A1F2B] uppercase tracking-wider font-semibold mt-2 inline-flex items-center justify-center gap-1 mx-auto link-draw-underline">
                  <span>Explore</span>
                  <span className="editorial-arrow">→</span>
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* ========================================================
          SECTION 3: IN SEASON NOW (Lookbook)
         ======================================================== */}
      <section className="bg-[#FAF3EE] py-20 border-y border-[#EEEEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-ui text-[11px] uppercase tracking-[0.25em] font-semibold text-[#7A1F2B] block mb-1">
                THE LOOKBOOK
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1A1A]">
                In season <span className="italic text-[#7A1F2B]">now</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#777777] mt-1">
                Looks our clients are loving. Book the exact style straight from the photo.
              </p>
            </div>
            <button
              onClick={() => {
                setActivePage('gallery');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="link-draw-underline font-ui text-xs font-semibold text-[#7A1F2B] uppercase tracking-[0.14em] whitespace-nowrap self-start sm:self-auto"
            >
              <span>See the lookbook</span>
              <span className="editorial-arrow">→</span>
            </button>
          </RevealSection>

          {/* 3 Showcase Cards */}
          <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {inSeasonItems.map((item, idx) => (
              <StaggerItem key={idx} yOffset={24} className="h-full">
                <div className="editorial-card bg-white rounded-2xl overflow-hidden border border-[#EEEEEE] hover:border-[#D9C7B8] p-3 flex flex-col justify-between group h-full">
                  <div className="relative h-72 rounded-xl overflow-hidden isolate [transform:translateZ(0)] bg-[#FAF3EE] mb-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      width={getImageDimensions(item.image).width}
                      height={getImageDimensions(item.image).height}
                      loading="lazy"
                      decoding="async"
                      className={`editorial-img w-full h-full object-cover ${item.imagePosition}`}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="space-y-3 px-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-serif text-base font-semibold text-[#1A1A1A] group-hover:text-[#7A1F2B] transition-colors duration-300">
                        {item.title}
                      </h3>
                      <span className="text-sm font-semibold text-[#7A1F2B] tabular-nums whitespace-nowrap">
                        GH₵ {item.priceGHC}
                      </span>
                    </div>
                    <button
                      onClick={() => handleBookStyle(item.serviceName)}
                      className="editorial-btn font-ui w-full py-2.5 px-4 bg-[#7A1F2B] hover:bg-[#631822] text-white rounded-full text-[11px] font-medium tracking-[0.12em] uppercase flex items-center justify-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#25D366] fill-current" />
                      <span>Book this style</span>
                      <span className="editorial-arrow">→</span>
                    </button>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* ========================================================
          SECTION 4: A FEW THINGS WE ASK OF YOU
         ======================================================== */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="bg-[#7A1F2B] text-white rounded-3xl p-8 sm:p-12 shadow-sm">
          <div className="text-center max-w-xl mx-auto space-y-2 mb-8">
            <span className="font-ui text-[11px] uppercase tracking-[0.25em] text-[#E5C2C7] font-semibold block">
              BEFORE YOU BOOK
            </span>
            <h2 className="font-serif text-3xl font-normal text-white">
              A few things we <span className="italic">ask of you</span>
            </h2>
            <p className="text-xs text-[#E5C2C7]">
              Clear expectations to keep every appointment comfortable and on time.
            </p>
          </div>

          <StaggerGroup staggerDelay={0.08} className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs leading-relaxed text-[#F5E6E8]">
            <StaggerItem yOffset={16}>
              <div className="bg-white/10 hover:bg-white/[0.14] transition-colors duration-300 p-5 rounded-2xl border border-white/15 space-y-1.5 h-full">
                <h4 className="font-serif text-sm font-semibold text-white">GH₵ 100 Deposit</h4>
                <p>{salonInfo.policies.deposit}</p>
              </div>
            </StaggerItem>
            <StaggerItem yOffset={16}>
              <div className="bg-white/10 hover:bg-white/[0.14] transition-colors duration-300 p-5 rounded-2xl border border-white/15 space-y-1.5 h-full">
                <h4 className="font-serif text-sm font-semibold text-white">48 Hours Notice</h4>
                <p>{salonInfo.policies.notice}</p>
              </div>
            </StaggerItem>
            <StaggerItem yOffset={16}>
              <div className="bg-white/10 hover:bg-white/[0.14] transition-colors duration-300 p-5 rounded-2xl border border-white/15 space-y-1.5 h-full">
                <h4 className="font-serif text-sm font-semibold text-white">Arrive On Time</h4>
                <p>{salonInfo.policies.punctuality}</p>
              </div>
            </StaggerItem>
            <StaggerItem yOffset={16}>
              <div className="bg-white/10 hover:bg-white/[0.14] transition-colors duration-300 p-5 rounded-2xl border border-white/15 space-y-1.5 h-full">
                <h4 className="font-serif text-sm font-semibold text-white">Service Duration</h4>
                <p>{salonInfo.policies.duration}</p>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </RevealSection>
      </section>

      {/* ========================================================
          SECTION 5: WHY CHOOSE US ("Beauty, with care")
         ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="text-center max-w-xl mx-auto space-y-2 mb-12">
          <span className="font-ui text-[11px] uppercase tracking-[0.25em] font-semibold text-[#7A1F2B]">
            OUR COMMITMENT
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1A1A]">
            Beauty, with care.
          </h2>
          <p className="text-xs sm:text-sm text-[#777777]">
            Four simple reasons women in Tamale choose our studio time after time.
          </p>
        </RevealSection>

        <StaggerGroup staggerDelay={0.09} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StaggerItem yOffset={20} className="h-full">
            <div className="editorial-card group bg-white p-6 rounded-2xl border border-[#EEEEEE] hover:border-[#D9C7B8] space-y-3 h-full">
              <div className="w-10 h-10 rounded-xl bg-[#FAF3EE] text-[#7A1F2B] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-base font-semibold text-[#1A1A1A]">
                Skilled Beauty Professionals
              </h3>
              <p className="text-xs text-[#666666] leading-relaxed">
                Trained stylists specialized in tension-free braiding, lace melting, and precision nail artistry.
              </p>
            </div>
          </StaggerItem>

          <StaggerItem yOffset={20} className="h-full">
            <div className="editorial-card group bg-white p-6 rounded-2xl border border-[#EEEEEE] hover:border-[#D9C7B8] space-y-3 h-full">
              <div className="w-10 h-10 rounded-xl bg-[#FAF3EE] text-[#7A1F2B] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-base font-semibold text-[#1A1A1A]">
                Quality Beauty Products
              </h3>
              <p className="text-xs text-[#666666] leading-relaxed">
                Clean scalp oils, hypoallergenic extensions, and premium gel lacquers that preserve natural texture.
              </p>
            </div>
          </StaggerItem>

          <StaggerItem yOffset={20} className="h-full">
            <div className="editorial-card group bg-white p-6 rounded-2xl border border-[#EEEEEE] hover:border-[#D9C7B8] space-y-3 h-full">
              <div className="w-10 h-10 rounded-xl bg-[#FAF3EE] text-[#7A1F2B] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-base font-semibold text-[#1A1A1A]">
                Personalised Beauty Services
              </h3>
              <p className="text-xs text-[#666666] leading-relaxed">
                Every appointment starts with a quick scalp and style consultation so your result matches your vision.
              </p>
            </div>
          </StaggerItem>

          <StaggerItem yOffset={20} className="h-full">
            <div className="editorial-card group bg-white p-6 rounded-2xl border border-[#EEEEEE] hover:border-[#D9C7B8] space-y-3 h-full">
              <div className="w-10 h-10 rounded-xl bg-[#FAF3EE] text-[#7A1F2B] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <Smile className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-base font-semibold text-[#1A1A1A]">
                Comfortable Salon Experience
              </h3>
              <p className="text-xs text-[#666666] leading-relaxed">
                Air-conditioned, serene, and clean environment on Hospital Road with unhurried hospitality.
              </p>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* ========================================================
          SECTION 6: TESTIMONIALS ("Kind words")
         ======================================================== */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="text-center max-w-xl mx-auto space-y-2 mb-10">
          <span className="font-ui text-[11px] uppercase tracking-[0.25em] font-semibold text-[#7A1F2B]">
            CLIENT REVIEWS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#1A1A1A]">
            Kind words.
          </h2>
          <p className="text-xs sm:text-sm text-[#777777]">
            Genuine feedback from women who trust us with their crowns.
          </p>
        </RevealSection>

        {publishedTestimonials.length === 0 ? (
          <RevealSection className="bg-white rounded-2xl p-8 text-center border border-[#EEEEEE]">
            <p className="text-xs text-[#888888]">No client reviews are currently published.</p>
          </RevealSection>
        ) : (
          <RevealSection className="bg-white rounded-3xl p-8 sm:p-12 border border-[#EEEEEE] relative shadow-xs">
            <AnimatePresence mode="wait">
              <motion.div
                key={publishedTestimonials[safeTestimonialIdx].id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-[#7A1F2B]">
                    {[...Array(publishedTestimonials[safeTestimonialIdx].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <span className="font-ui text-xs text-[#7A1F2B] font-medium bg-[#FAF3EE] px-3 py-1 rounded-full border border-[#EEEEEE]">
                    {publishedTestimonials[safeTestimonialIdx].service}
                  </span>
                </div>

                <blockquote className="font-editorial text-lg sm:text-xl text-[#1A1A1A] leading-relaxed italic mb-8">
                  "{publishedTestimonials[safeTestimonialIdx].comment}"
                </blockquote>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center justify-between pt-6 border-t border-[#EEEEEE]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={publishedTestimonials[safeTestimonialIdx].id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                >
                  <p className="font-semibold text-sm text-[#1A1A1A]">
                    {publishedTestimonials[safeTestimonialIdx].name}
                  </p>
                  <p className="text-xs text-[#888888]">Verified Tamale Client</p>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center gap-2">
                <button
                  onClick={prevTestimonial}
                  className="editorial-btn p-2 rounded-full border border-[#EEEEEE] text-[#1A1A1A] hover:bg-[#FAF3EE] hover:border-[#D9C7B8]"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs text-[#888888] tabular-nums font-mono px-1">
                  {safeTestimonialIdx + 1}/{publishedTestimonials.length}
                </span>
                <button
                  onClick={nextTestimonial}
                  className="editorial-btn p-2 rounded-full border border-[#EEEEEE] text-[#1A1A1A] hover:bg-[#FAF3EE] hover:border-[#D9C7B8]"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </RevealSection>
        )}
      </section>

      {/* ========================================================
          SECTION 7: FINAL WHATSAPP CTA
         ======================================================== */}
      <section className="bg-[#FAF3EE] py-20 border-t border-[#EEEEEE]">
        <RevealSection className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="font-ui text-[11px] uppercase tracking-[0.25em] font-semibold text-[#7A1F2B] block">
            READY WHEN YOU ARE
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1A1A]">
            Ready for your next look?
          </h2>
          <p className="text-sm sm:text-base text-[#666666] leading-relaxed max-w-lg mx-auto">
            Let's help you find the perfect style for your next beauty appointment. Discuss your availability and details directly with our team on WhatsApp.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={handleBookViaWhatsApp}
              className="editorial-btn font-ui px-8 py-3.5 bg-[#7A1F2B] hover:bg-[#631822] text-white rounded-full font-medium text-[11px] tracking-[0.14em] uppercase shadow-xs hover:shadow-md flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4 text-[#25D366] fill-current" />
              <span>BOOK VIA WHATSAPP</span>
            </button>

            <button
              onClick={() => {
                setActivePage('styles');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="editorial-btn font-ui px-8 py-3.5 bg-white hover:bg-[#F3E7DC] text-[#1A1A1A] border border-[#EEEEEE] hover:border-[#7A1F2B] rounded-full font-medium text-[11px] tracking-[0.14em] uppercase"
            >
              EXPLORE OUR SERVICES
            </button>
          </div>
        </RevealSection>
      </section>
    </div>
  );
};
