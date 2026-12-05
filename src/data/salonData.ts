export interface ServiceItem {
  id: string;
  name: string;
  category: 'braids' | 'wigs' | 'nails' | 'makeup';
  categoryLabel: string;
  priceGHC: number;
  startingPrice?: boolean;
  workmanshipPriceGHC?: number;
  fullPackagePriceGHC?: number;
  hasPackages?: boolean;
  description: string;
  image: string;
  imagePosition?: string;
  featured?: boolean;
  enabled?: boolean;
  customWhatsAppMessage?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'braids' | 'wigs' | 'nails' | 'makeup' | 'salon';
  categoryLabel: string;
  image: string;
  description: string;
  featured?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  service: string;
  comment: string;
  rating: number;
  image?: string;
  published: boolean;
}

export interface SalonInfo {
  name: string;
  tagline: string;
  subHeading: string;
  heroKicker: string;
  heroHeadline: string;
  heroDescription: string;
  location: string;
  city: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappNumber: string;
  email: string;
  googleMapsUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  tiktokUrl: string;
  openingHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  policies: {
    deposit: string;
    notice: string;
    punctuality: string;
    duration: string;
  };
}

export const DEFAULT_IMAGES = {
  hero: '/src/assets/images/hero_beauty_studio_1794392631248.jpg',
  braids: '/src/assets/images/service_hair_braids_1794392630644.jpg',
  knotlessBraids: '/src/assets/images/knotless_braids_1794874859218.jpg',
  boxBraids: '/src/assets/images/regenerated_image_1794934018712.png',
  spiralBraids: '/src/assets/images/spiral_braids_1794874860880.jpg',
  stitchPonytail: '/src/assets/images/stitch_ponytail_1794874860351.jpg',
  stitchBraids: '/src/assets/images/stitch_braids_cornrows_1794904708082.jpg',
  cornrowsDesign: '/src/assets/images/regenerated_image_1794934021237.png',
  bohoCurls: '/src/assets/images/gallery_boho_curls_1794396302786.jpg',
  wigInstall: '/src/assets/images/regenerated_image_1794958268466.png',
  frontalWig: '/src/assets/images/regenerated_image_1794901103707.webp',
  customWig: '/src/assets/images/regenerated_image_1794958267209.jpg',
  makeup: '/src/assets/images/service_makeup_glam_1794392632518.jpg',
  fullGlam: '/src/assets/images/full_glam_makeup_1794874863544.jpg',
  bridalMakeup: '/src/assets/images/bridal_makeup_1794874864572.jpg',
  photoshootGlam: '/src/assets/images/photoshoot_glam_1794874865680.jpg',
  freshFace: '/src/assets/images/fresh_face_makeup_1794874865392.jpg',
  nails: '/src/assets/images/regenerated_image_1794934009780.png',
  acrylicNails: '/src/assets/images/regenerated_image_1794934009780.png',
  manicure: '/src/assets/images/spa_manicure_1794874862964.jpg',
  pedicure: '/src/assets/images/eucalyptus_pedicure_1794874862979.jpg',
  salon: '/src/assets/images/hero_beauty_studio_1794392631248.jpg',
};

export const DEFAULT_SALON_INFO: SalonInfo = {
  name: 'Bukslay Beauty Studio',
  tagline: 'Women’s Luxury Beauty & Protective Styling',
  subHeading: 'Beauty that feels like you, crafted to last.',
  heroKicker: 'YOUR BEAUTY, YOUR STYLE',
  heroHeadline: 'Beauty that feels like you, crafted to last.',
  heroDescription: 'From beautiful braids to flawless makeup, discover beauty services designed to make you feel confident and beautiful.',
  location: 'Hospital Road, Opposite Central Commercial Plaza, Tamale, Northern Region, Ghana',
  city: 'Tamale, Ghana',
  phoneDisplay: '+233 55 701 3291',
  phoneRaw: '+233557013291',
  whatsappNumber: '233557013291',
  email: 'info@bukslay.com',
  googleMapsUrl: 'https://maps.google.com/?q=Hospital+Road+Tamale+Ghana',
  instagramUrl: 'https://instagram.com/bukslay',
  facebookUrl: 'https://facebook.com/bukslay',
  tiktokUrl: 'https://tiktok.com/@bukslay',
  openingHours: {
    weekdays: 'Monday – Friday: 8:00 AM – 7:00 PM',
    saturday: 'Saturday: 8:00 AM – 7:30 PM',
    sunday: 'Sunday: Closed (VIP Bridal by Appointment)',
  },
  policies: {
    deposit: 'GH₵ 100 deposit secures your appointment and is deducted from your final bill.',
    notice: '48 hours notice needed to reschedule without forfeiting deposit.',
    punctuality: '15-minute grace period. Please arrive on time so your stylist has undivided attention.',
    duration: 'Service time is for styling. Add-on wash, detangle, or blow-dry may require extra time.',
  },
};

export const INITIAL_SERVICES: ServiceItem[] = [
  // 1. BRAIDING
  {
    id: 'braid-1',
    name: 'Knotless Braids',
    category: 'braids',
    categoryLabel: 'Braiding',
    priceGHC: 280,
    startingPrice: true,
    description: 'Painless, tension-free knotless braids with neat square or triangular partings and lightweight finish.',
    image: '/src/assets/images/knotless_braids_1794874859218.jpg',
    imagePosition: 'object-top',
    featured: true,
    enabled: true,
  },
  {
    id: 'braid-2',
    name: 'Boho Braids',
    category: 'braids',
    categoryLabel: 'Braiding',
    priceGHC: 350,
    startingPrice: true,
    description: 'Bohemian knotless or box braids with soft human hair curly tendrils cascading throughout.',
    image: '/src/assets/images/gallery_boho_curls_1794396302786.jpg',
    imagePosition: 'object-top',
    featured: true,
    enabled: true,
  },
  {
    id: 'braid-3',
    name: 'Stitch Braids',
    category: 'braids',
    categoryLabel: 'Braiding',
    priceGHC: 220,
    startingPrice: true,
    description: 'Crisp geometric stitch cornrows sculpted with surgical precision and clean scalp lines.',
    image: '/src/assets/images/stitch_braids_cornrows_1794904708082.jpg',
    imagePosition: 'object-[50%_20%]',
    featured: true,
    enabled: true,
  },
  {
    id: 'braid-4',
    name: 'Single Braids',
    category: 'braids',
    categoryLabel: 'Braiding',
    priceGHC: 250,
    startingPrice: true,
    description: 'Classic durable box braids tailored to your desired size, length, and color choice.',
    image: '/src/assets/images/regenerated_image_1794934018712.png',
    imagePosition: 'object-[50%_20%]',
    featured: false,
    enabled: true,
  },
  {
    id: 'braid-5',
    name: 'Cornrows with Design',
    category: 'braids',
    categoryLabel: 'Braiding',
    priceGHC: 180,
    startingPrice: true,
    description: 'All-back or creative curved tribal cornrows adorned with optional beads or cuffs.',
    image: '/src/assets/images/regenerated_image_1794934021237.png',
    imagePosition: 'object-[50%_20%]',
    featured: false,
    enabled: true,
  },
  {
    id: 'braid-6',
    name: 'Spiral Braids',
    category: 'braids',
    categoryLabel: 'Braiding',
    priceGHC: 300,
    startingPrice: true,
    description: 'Chic spiral curled ends with silky lightweight texture that turns heads.',
    image: '/src/assets/images/spiral_braids_1794874860880.jpg',
    imagePosition: 'object-top',
    featured: false,
    enabled: true,
  },
  {
    id: 'braid-9',
    name: 'Ponies / Stitch & Ponies',
    category: 'braids',
    categoryLabel: 'Braiding',
    priceGHC: 240,
    startingPrice: true,
    description: 'High or low sleek stitch braid ponytail with sleek edges and voluminous tail.',
    image: '/src/assets/images/stitch_ponytail_1794874860351.jpg',
    imagePosition: 'object-top',
    featured: false,
    enabled: true,
  },

  // 2. WIGS
  {
    id: 'wig-1',
    name: 'Frontal / Closure Wig Installation',
    category: 'wigs',
    categoryLabel: 'Wigs',
    priceGHC: 180,
    startingPrice: false,
    hasPackages: true,
    workmanshipPriceGHC: 180,
    fullPackagePriceGHC: 650,
    description: 'Custom hairline customization, bleached knots, tinted HD lace melt, and thermal styling.',
    image: '/src/assets/images/regenerated_image_1794901103707.webp',
    imagePosition: 'object-[50%_18%]',
    featured: true,
    enabled: true,
  },
  {
    id: 'wig-2',
    name: 'Human Hair Wigs & Custom Units',
    category: 'wigs',
    categoryLabel: 'Wigs',
    priceGHC: 850,
    startingPrice: true,
    hasPackages: true,
    workmanshipPriceGHC: 250,
    fullPackagePriceGHC: 850,
    description: '100% raw human hair custom-made wigs tailored to head measurements with long-lasting caps.',
    image: '/src/assets/images/regenerated_image_1794958267209.jpg',
    imagePosition: 'object-[50%_22%]',
    featured: true,
    enabled: true,
  },
  {
    id: 'wig-3',
    name: 'Wig Revamp & Deep Conditioning Treatment',
    category: 'wigs',
    categoryLabel: 'Wigs',
    priceGHC: 120,
    startingPrice: false,
    description: 'Clarifying wash, intensive silicone conditioning bath, silk press, and tip trimming for old wigs.',
    image: '/src/assets/images/regenerated_image_1794958268466.png',
    imagePosition: 'object-top',
    featured: false,
    enabled: true,
  },

  // 3. NAILS
  {
    id: 'nail-1',
    name: 'Classic Spa Manicure',
    category: 'nails',
    categoryLabel: 'Nails',
    priceGHC: 90,
    startingPrice: false,
    description: 'Nail shaping, gentle cuticle care, hand scrub, hydration massage, and regular or gel polish.',
    image: '/src/assets/images/spa_manicure_1794874862964.jpg',
    imagePosition: 'object-center',
    featured: false,
    enabled: true,
  },
  {
    id: 'nail-2',
    name: 'Deluxe Eucalyptus Spa Pedicure',
    category: 'nails',
    categoryLabel: 'Nails',
    priceGHC: 140,
    startingPrice: false,
    description: 'Whirlpool foot soak, Dead Sea salt scrub, intensive heel callous buffing, massage, and gel polish.',
    image: '/src/assets/images/eucalyptus_pedicure_1794874862979.jpg',
    imagePosition: 'object-center',
    featured: true,
    enabled: true,
  },
  {
    id: 'nail-3',
    name: 'Acrylic Nails Full Set',
    category: 'nails',
    categoryLabel: 'Nails',
    priceGHC: 180,
    startingPrice: true,
    description: 'Sculpted acrylic tips with high-density polymer in almond, coffin, or square shape.',
    image: '/src/assets/images/regenerated_image_1794934009780.png',
    imagePosition: 'object-[50%_38%]',
    featured: true,
    enabled: true,
  },

  // 4. MAKEUP
  {
    id: 'makeup-1',
    name: 'Soft Glam Makeup',
    category: 'makeup',
    categoryLabel: 'Makeup',
    priceGHC: 250,
    startingPrice: false,
    description: 'Radiant skin-like finish, neutral eyeshadow, sculpted brows, fluttery lashes, and nude glossy lip.',
    image: '/src/assets/images/service_makeup_glam_1794392632518.jpg',
    imagePosition: 'object-[50%_22%]',
    featured: true,
    enabled: true,
  },
  {
    id: 'makeup-2',
    name: 'Full Glam & Cut Crease',
    category: 'makeup',
    categoryLabel: 'Makeup',
    priceGHC: 320,
    startingPrice: false,
    description: 'High-drama evening glamour with bold liner, glitter cut crease, contouring, and 3D mink lashes.',
    image: '/src/assets/images/full_glam_makeup_1794874863544.jpg',
    imagePosition: 'object-top',
    featured: false,
    enabled: true,
  },
  {
    id: 'makeup-3',
    name: 'Royal Bridal Makeup (Traditional & White)',
    category: 'makeup',
    categoryLabel: 'Makeup',
    priceGHC: 550,
    startingPrice: true,
    description: 'Sweat-proof, 24-hour durable bridal glamour tailored for Northern Ghanaian ceremonies and photos.',
    image: '/src/assets/images/bridal_makeup_1794874864572.jpg',
    imagePosition: 'object-top',
    featured: true,
    enabled: true,
  },
  {
    id: 'makeup-4',
    name: 'Birthday & Photoshoot Glam',
    category: 'makeup',
    categoryLabel: 'Makeup',
    priceGHC: 280,
    startingPrice: false,
    description: 'High-definition 4K camera-ready makeup designed to photograph flawlessly under studio strobes.',
    image: '/src/assets/images/photoshoot_glam_1794874865680.jpg',
    imagePosition: 'object-top',
    featured: false,
    enabled: true,
  },
  {
    id: 'makeup-5',
    name: 'Everyday Fresh Face Makeup',
    category: 'makeup',
    categoryLabel: 'Makeup',
    priceGHC: 180,
    startingPrice: false,
    description: 'Minimalist clean-girl aesthetic with light tinted base, groomed brows, mascara, and lip tint.',
    image: '/src/assets/images/fresh_face_makeup_1794874865392.jpg',
    imagePosition: 'object-top',
    featured: false,
    enabled: true,
  },

];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Signature Knotless Braids',
    category: 'braids',
    categoryLabel: 'Braids',
    image: DEFAULT_IMAGES.knotlessBraids,
    description: 'Clean mid-back knotless braids with lightweight ends and zero scalp tension.',
    featured: true,
  },
  {
    id: 'gal-2',
    title: 'Geometric Stitch Cornrows',
    category: 'braids',
    categoryLabel: 'Braids',
    image: DEFAULT_IMAGES.stitchBraids,
    description: 'Precision stitch partings and symmetrical curved cornrows.',
    featured: true,
  },
  {
    id: 'gal-3',
    title: 'Bohemian Knotless with Tendrils',
    category: 'braids',
    categoryLabel: 'Braids',
    image: DEFAULT_IMAGES.bohoCurls,
    description: 'Full boho curls blended into silky espresso braids.',
    featured: true,
  },
  {
    id: 'gal-4',
    title: 'Melted HD Lace Closure Install',
    category: 'wigs',
    categoryLabel: 'Wigs',
    image: DEFAULT_IMAGES.customWig,
    description: 'Seamless melted lace hairline with custom bleached knots and sleek styling.',
    featured: true,
  },
  {
    id: 'gal-5',
    title: 'Soft Glam Champagne Bridal Look',
    category: 'makeup',
    categoryLabel: 'Makeup',
    image: DEFAULT_IMAGES.bridalMakeup,
    description: 'Luminous skin with neutral cut crease and pearl hair accessories.',
    featured: true,
  },
  {
    id: 'gal-6',
    title: 'Minimalist Nude Gel & Spa Care',
    category: 'nails',
    categoryLabel: 'Nails',
    image: DEFAULT_IMAGES.manicure,
    description: 'Clean Russian cuticle manicure and milky nude overlay.',
    featured: true,
  },
  {
    id: 'gal-7',
    title: 'Bukslay Studio Interior Showroom',
    category: 'salon',
    categoryLabel: 'Salon Interior',
    image: DEFAULT_IMAGES.salon,
    description: 'Tranquil travertine styling stations and private VIP booths on Hospital Road, Tamale.',
    featured: true,
  },
];

export const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    name: 'Zenabu Issah',
    service: 'Knotless Braids',
    comment: 'The best braiding experience I’ve had in Tamale. Zero pain, done in under 4 hours, and my edges are completely intact. Booking on WhatsApp was super easy!',
    rating: 5,
    published: true,
  },
  {
    id: 'test-2',
    name: 'Hajia Mariam Alhassan',
    service: 'Bridal Makeup & Frontal Install',
    comment: 'My bridal makeup stayed fresh through the heat and all our wedding ceremonies. The team is polite, respectful of time, and true artists.',
    rating: 5,
    published: true,
  },
  {
    id: 'test-3',
    name: 'Naa Dedei Boateng',
    service: 'Boho Braids',
    comment: 'Bukslay is truly elegant. The salon is calm and spotless. The WhatsApp concierge responded to my questions within 2 minutes. Highly recommend!',
    rating: 5,
    published: true,
  },
];

// Helper functions for WhatsApp URL construction
export function getWhatsAppNumber(): string {
  try {
    const stored = localStorage.getItem('bukslay_salon_info');
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.whatsappNumber || DEFAULT_SALON_INFO.whatsappNumber;
    }
  } catch (e) {
    // ignore
  }
  return DEFAULT_SALON_INFO.whatsappNumber;
}

// 8.1 General Booking Button
export function buildServiceBookingUrl(serviceName: string, packageType?: 'Workmanship Only' | 'Full Package (Hair Included)'): string {
  const num = getWhatsAppNumber();
  let text = '';
  if (packageType) {
    text = `Hello, I would like to book an appointment for ${serviceName} - ${packageType}. Please let me know your availability, the booking requirements, and any other information I need to know. Thank you.`;
  } else {
    text = `Hello, I would like to book an appointment for ${serviceName}. Please let me know your availability, the booking requirements, and any other information I need to know. Thank you.`;
  }
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}

// 8.2 General Enquiry Button
export function buildGeneralEnquiryUrl(): string {
  const num = getWhatsAppNumber();
  const text = 'Hello, I would like to make an enquiry about your beauty services. Please provide me with more information. Thank you.';
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}

// 8.6 Homepage Book Now Button
export function buildHomepageBookNowUrl(): string {
  const num = getWhatsAppNumber();
  const text = 'Hello, I would like to book a beauty appointment at your salon. Please help me with the available services and appointment arrangements.';
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}

// 11. Contact Page Enquiry URL
export function buildContactEnquiryUrl(customerName: string, subject: string, message: string): string {
  const num = getWhatsAppNumber();
  const text = `Hello, my name is ${customerName.trim()}.\n\nI would like to make an enquiry about: ${subject.trim()}.\n\nMy message:\n${message.trim()}\n\nPlease assist me. Thank you.`;
  return `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
}

const REMOVED_SERVICE_IDS = new Set([
  'braid-7',
  'braid-8',
  'braid-10',
  'wig-4',
  'wig-5',
  'nail-4',
  'nail-5',
  'nail-6',
  'nail-7',
  'care-1',
  'care-2',
  'care-3',
  'care-4',
  'care-5',
]);

const SERVICE_IMAGE_BY_ID: Record<string, string> = Object.fromEntries(
  INITIAL_SERVICES.map((service) => [service.id, service.image])
);

const SERVICE_POSITION_BY_ID: Record<string, string> = Object.fromEntries(
  INITIAL_SERVICES.map((service) => [service.id, service.imagePosition || 'object-top'])
);

const LEGACY_SHARED_OR_MISMATCHED_IMAGES = new Set<string>([
  '/src/assets/images/service_hair_braids_1794392630644.jpg',
  '/src/assets/images/gallery_stitch_braids_1794396302370.jpg',
  '/src/assets/images/gallery_boho_curls_1794396302786.jpg',
  '/src/assets/images/gallery_wig_install_1794396301002.jpg',
  '/src/assets/images/service_makeup_glam_1794392632518.jpg',
  '/src/assets/images/service_spa_nails_1794392632041.jpg',
  '/src/assets/images/hero_beauty_studio_1794392631248.jpg',
  '/src/assets/images/box_braids_1794874859955.jpg',
  '/src/assets/images/cornrows_design_braids_1794904708638.jpg',
  '/src/assets/images/human_hair_wig_1794874861408.jpg',
  '/src/assets/images/acrylic_nails_fullset_1794904708247.jpg',
  '/src/assets/images/regenerated_image_1794934014684.png',
]);

// LocalStorage helpers for dynamic admin updates
export function loadServices(): ServiceItem[] {
  try {
    const raw = localStorage.getItem('bukslay_services');
    if (raw) {
      const parsed: Array<Omit<ServiceItem, 'category'> & { category: string }> = JSON.parse(raw);
      const seenImages = new Set<string>();
      return parsed
        .filter((item) => !REMOVED_SERVICE_IDS.has(item.id) && item.category !== 'haircare')
        .map((item) => {
          const uniqueDefault = SERVICE_IMAGE_BY_ID[item.id];
          const defaultPos = SERVICE_POSITION_BY_ID[item.id];
          const isStaleOrMismatched =
            Boolean(uniqueDefault) &&
            (LEGACY_SHARED_OR_MISMATCHED_IMAGES.has(item.image) && item.image !== uniqueDefault);
          const isDuplicateImage =
            Boolean(uniqueDefault) && !item.image.startsWith('data:') && seenImages.has(item.image);

          const shouldResetImage = isStaleOrMismatched || isDuplicateImage || !item.image;
          const resolvedImage = shouldResetImage
            ? uniqueDefault || item.image
            : item.image;

          seenImages.add(resolvedImage);

          return {
            ...item,
            image: resolvedImage,
            imagePosition: shouldResetImage
              ? defaultPos || 'object-top'
              : item.imagePosition || defaultPos || 'object-top',
          };
        }) as ServiceItem[];
    }
  } catch (e) {
    // fallback
  }
  return INITIAL_SERVICES;
}

export function saveServices(services: ServiceItem[]): void {
  localStorage.setItem('bukslay_services', JSON.stringify(services));
}

const GALLERY_IMAGE_BY_ID: Record<string, string> = Object.fromEntries(
  INITIAL_GALLERY.map((item) => [item.id, item.image])
);

export function loadGallery(): GalleryItem[] {
  try {
    const raw = localStorage.getItem('bukslay_gallery');
    if (raw) {
      const parsed: GalleryItem[] = JSON.parse(raw);
      return parsed.map((item) => {
        const updatedImage = GALLERY_IMAGE_BY_ID[item.id];
        if (updatedImage && LEGACY_SHARED_OR_MISMATCHED_IMAGES.has(item.image) && item.image !== updatedImage) {
          return { ...item, image: updatedImage };
        }
        return item;
      });
    }
  } catch (e) {
    // fallback
  }
  return INITIAL_GALLERY;
}

export function saveGallery(items: GalleryItem[]): void {
  localStorage.setItem('bukslay_gallery', JSON.stringify(items));
}

export function loadTestimonials(): TestimonialItem[] {
  try {
    const raw = localStorage.getItem('bukslay_testimonials');
    if (raw) return JSON.parse(raw);
  } catch (e) {
    // fallback
  }
  return INITIAL_TESTIMONIALS;
}

export function saveTestimonials(items: TestimonialItem[]): void {
  localStorage.setItem('bukslay_testimonials', JSON.stringify(items));
}

export function loadSalonInfo(): SalonInfo {
  try {
    const raw = localStorage.getItem('bukslay_salon_info');
    if (raw) return { ...DEFAULT_SALON_INFO, ...JSON.parse(raw) };
  } catch (e) {
    // fallback
  }
  return DEFAULT_SALON_INFO;
}

export function saveSalonInfo(info: SalonInfo): void {
  localStorage.setItem('bukslay_salon_info', JSON.stringify(info));
}
