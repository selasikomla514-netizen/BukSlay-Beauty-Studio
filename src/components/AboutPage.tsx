import React from 'react';
import { Heart, ShieldCheck, Compass, MessageSquare } from 'lucide-react';
import { SalonInfo, DEFAULT_IMAGES, getImageDimensions, buildHomepageBookNowUrl } from '../data/salonData';
import {
  HeroReveal,
  RevealSection,
  StaggerGroup,
  StaggerItem,
  ImageMaskReveal
} from './MotionPrimitives';

interface AboutPageProps {
  salonInfo: SalonInfo;
}

export const AboutPage: React.FC<AboutPageProps> = ({ salonInfo }) => {
  const team = [
    {
      name: 'Amina Bukari',
      role: 'Creative Director & Master Braider',
      specialty: 'Knotless, Boho & Stitch Parting',
      image: '/images/regenerated_image_1794957875705.webp',
      imagePosition: 'object-[50%_20%]',
    },
    {
      name: 'Fatima Zohra',
      role: 'Head Makeup Artist',
      specialty: 'Soft Glam & Northern Bridal Beauty',
      image: '/images/specialist_fatima_makeup_1794928769823.webp',
      imagePosition: 'object-top',
    },
    {
      name: 'Sandra Mensah',
      role: 'Senior Nail Artist & Spa Lead',
      specialty: 'Russian Manicure & Acrylic Art',
      image: '/images/specialist_sandra_nails_1794928770658.webp',
      imagePosition: 'object-top',
    },
  ];

  return (
    <div className="pt-8 pb-24 space-y-20">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2">
        <HeroReveal delay={0.03} yOffset={12}>
          <span className="font-ui text-[11px] uppercase tracking-[0.25em] font-semibold text-[#7A1F2B] block">
            THE STUDIO
          </span>
        </HeroReveal>
        <HeroReveal delay={0.1} yOffset={18}>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#1A1A1A]">
            Stylists who are <span className="italic text-[#7A1F2B]">just like you</span>
          </h1>
        </HeroReveal>
        <HeroReveal delay={0.17} yOffset={14}>
          <p className="text-xs sm:text-sm text-[#777777] max-w-xl mx-auto">
            The stylists behind {salonInfo.name} believe in the beauty of protective styles, and that there’s nothing wrong with enhancing what you already have and loving the crown on your head.
          </p>
        </HeroReveal>
      </section>

      {/* Narrative & Visual Split */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <RevealSection className="lg:col-span-6 space-y-5 text-sm text-[#555555] leading-relaxed">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1A1A]">
              Our Story in Tamale
            </h2>
            <p>
              {salonInfo.name} was established with one guiding purpose: to offer women in Tamale a serene, clean, and unhurried beauty sanctuary. We noticed that getting braided or having a wig installed often involved painful tension, chaotic waiting rooms, and unpredictable pricing.
            </p>
            <p>
              We changed that. At our Hospital Road studio, every appointment is scheduled directly via WhatsApp so your stylist is prepared the moment you arrive. We take our time with gentle partings, premium hypoallergenic braiding extensions, and medical-grade sanitization.
            </p>
            <p>
              Whether you are preparing for a royal wedding, graduation, or refreshing your weekly protective style, we ensure you leave feeling relaxed, respected, and undeniably confident.
            </p>

            <div className="pt-2">
              <button
                onClick={() => window.open(buildHomepageBookNowUrl(), '_blank', 'noopener,noreferrer')}
                className="editorial-btn font-ui px-6 py-3 bg-[#7A1F2B] hover:bg-[#631822] text-white rounded-full text-[11px] font-medium tracking-[0.14em] uppercase flex items-center gap-2 shadow-xs hover:shadow-md"
              >
                <MessageSquare className="w-4 h-4 text-[#25D366] fill-current" />
                <span>BOOK YOUR VISIT ON WHATSAPP</span>
              </button>
            </div>
          </RevealSection>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#EEEEEE] bg-[#FAF3EE] shadow-xs">
              <ImageMaskReveal>
                <img
                  src={DEFAULT_IMAGES.hero}
                  alt="Bukslay Beauty Studio interior in Tamale"
                  width={getImageDimensions(DEFAULT_IMAGES.hero).width}
                  height={getImageDimensions(DEFAULT_IMAGES.hero).height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-[400px] object-cover"
                  referrerPolicy="no-referrer"
                />
              </ImageMaskReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-[#FAF3EE] py-16 border-y border-[#EEEEEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="text-center max-w-xl mx-auto space-y-2 mb-10">
            <span className="font-ui text-[11px] uppercase tracking-[0.25em] font-semibold text-[#7A1F2B]">
              CORE VALUES
            </span>
            <h3 className="font-serif text-3xl font-normal text-[#1A1A1A]">
              How we care for your crown
            </h3>
          </RevealSection>

          <StaggerGroup staggerDelay={0.09} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StaggerItem yOffset={20} className="h-full">
              <div className="editorial-card group bg-white p-6 rounded-2xl border border-[#EEEEEE] hover:border-[#D9C7B8] space-y-2.5 h-full">
                <div className="w-10 h-10 rounded-xl bg-[#FAF3EE] text-[#7A1F2B] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <Heart className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-base font-semibold text-[#1A1A1A]">Scalp-First Health</h4>
                <p className="text-xs text-[#666666] leading-relaxed">
                  Tension-free braiding and careful weight distribution protect your natural hairline and follicles from stress.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem yOffset={20} className="h-full">
              <div className="editorial-card group bg-white p-6 rounded-2xl border border-[#EEEEEE] hover:border-[#D9C7B8] space-y-2.5 h-full">
                <div className="w-10 h-10 rounded-xl bg-[#FAF3EE] text-[#7A1F2B] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-base font-semibold text-[#1A1A1A]">Strict Hygiene</h4>
                <p className="text-xs text-[#666666] leading-relaxed">
                  Combs, clips, and nail implements undergo UV sanitization and disinfectant baths between every single client.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem yOffset={20} className="h-full">
              <div className="editorial-card group bg-white p-6 rounded-2xl border border-[#EEEEEE] hover:border-[#D9C7B8] space-y-2.5 h-full">
                <div className="w-10 h-10 rounded-xl bg-[#FAF3EE] text-[#7A1F2B] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <Compass className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-base font-semibold text-[#1A1A1A]">Punctual Service</h4>
                <p className="text-xs text-[#666666] leading-relaxed">
                  Appointments are held strictly to time so you never spend hours waiting in an overcrowded reception area.
                </p>
              </div>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* Team Profiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealSection className="text-center max-w-xl mx-auto space-y-2 mb-10">
          <span className="font-ui text-[11px] uppercase tracking-[0.25em] font-semibold text-[#7A1F2B]">
            OUR SPECIALISTS
          </span>
          <h3 className="font-serif text-3xl font-normal text-[#1A1A1A]">
            Meet the Bukslay Team
          </h3>
        </RevealSection>

        <StaggerGroup staggerDelay={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch w-full">
          {team.map((member) => (
            <StaggerItem key={member.name} yOffset={22} className="h-full min-w-0">
              <div className="editorial-card group bg-white rounded-2xl border border-[#EEEEEE] hover:border-[#D9C7B8] p-4 flex flex-col h-full w-full min-w-0 overflow-hidden">
                <div className="min-w-0 w-full">
                  <div className="relative w-full aspect-[4/3] shrink-0 rounded-xl overflow-hidden isolate [transform:translateZ(0)] bg-[#FAF3EE] mb-4">
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.role}`}
                      width={getImageDimensions(member.image).width}
                      height={getImageDimensions(member.image).height}
                      loading="lazy"
                      decoding="async"
                      onError={(e) => {
                        e.currentTarget.style.opacity = '0';
                      }}
                      className={`editorial-img block w-full h-full object-cover ${member.imagePosition}`}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <h4 className="font-serif text-lg font-medium text-[#1A1A1A] group-hover:text-[#7A1F2B] transition-colors duration-300">{member.name}</h4>
                  <p className="font-ui text-[11px] font-semibold text-[#7A1F2B] uppercase tracking-wider mt-0.5">{member.role}</p>
                  <p className="text-xs text-[#777777] mt-1 font-medium">Specialty: {member.specialty}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </div>
  );
};
