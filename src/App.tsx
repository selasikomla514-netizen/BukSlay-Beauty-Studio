import React, { useState, useEffect } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'motion/react';
import { Header, PageId } from './components/Header';
import { HomePage } from './components/HomePage';
import { ServicesPage } from './components/ServicesPage';
import { GalleryPage } from './components/GalleryPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { AdminDashboard } from './components/AdminDashboard';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { EDITORIAL_EASE } from './components/MotionPrimitives';
import { 
  loadSalonInfo, 
  saveSalonInfo, 
  loadServices, 
  saveServices, 
  loadGallery, 
  saveGallery, 
  loadTestimonials, 
  saveTestimonials,
  DEFAULT_SALON_INFO,
  INITIAL_SERVICES,
  INITIAL_GALLERY,
  INITIAL_TESTIMONIALS,
  SalonInfo,
  ServiceItem,
  GalleryItem,
  TestimonialItem
} from './data/salonData';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [selectedServiceCategory, setSelectedServiceCategory] = useState<string>('all');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // Loaded data from localStorage or defaults
  const [salonInfo, setSalonInfo] = useState<SalonInfo>(loadSalonInfo);
  const [services, setServices] = useState<ServiceItem[]>(loadServices);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(loadGallery);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(loadTestimonials);

  // Sync hash or path with page state
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      const pathRoute = window.location.pathname.replace(/^\/+|\/+$/g, '') as PageId;
      const route = hash || pathRoute;
      if (['home', 'styles', 'wigs', 'nails', 'makeup', 'gallery', 'about', 'contact', 'admin'].includes(route)) {
        if (route === 'styles') {
          setSelectedServiceCategory('braids');
        } else if (route === 'wigs' || route === 'nails' || route === 'makeup') {
          setSelectedServiceCategory(route);
        }
        setActivePage(route);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handlePageChange = (newPage: PageId) => {
    if (newPage === 'styles') {
      setSelectedServiceCategory('braids');
    } else if (newPage === 'wigs' || newPage === 'nails' || newPage === 'makeup') {
      setSelectedServiceCategory(newPage);
    }
    setActivePage(newPage);
    window.location.hash = newPage;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategoryFromHome = (categoryKey: string) => {
    setSelectedServiceCategory(categoryKey);
    const targetPage: PageId =
      categoryKey === 'braids'
        ? 'styles'
        : (categoryKey as PageId);
    setActivePage(targetPage);
    window.location.hash = targetPage;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // State update handlers that write to localStorage
  const handleUpdateSalonInfo = (newInfo: SalonInfo) => {
    setSalonInfo(newInfo);
    saveSalonInfo(newInfo);
  };

  const handleUpdateServices = (newServices: ServiceItem[]) => {
    setServices(newServices);
    saveServices(newServices);
  };

  const handleUpdateGallery = (newGallery: GalleryItem[]) => {
    setGalleryItems(newGallery);
    saveGallery(newGallery);
  };

  const handleUpdateTestimonials = (newTestimonials: TestimonialItem[]) => {
    setTestimonials(newTestimonials);
    saveTestimonials(newTestimonials);
  };

  const handleResetAll = () => {
    if (window.confirm('Reset all website services, prices, and gallery photos back to initial defaults?')) {
      setSalonInfo(DEFAULT_SALON_INFO);
      saveSalonInfo(DEFAULT_SALON_INFO);
      setServices(INITIAL_SERVICES);
      saveServices(INITIAL_SERVICES);
      setGalleryItems(INITIAL_GALLERY);
      saveGallery(INITIAL_GALLERY);
      setTestimonials(INITIAL_TESTIMONIALS);
      saveTestimonials(INITIAL_TESTIMONIALS);
    }
  };

  const pageTransitionKey = ['styles', 'wigs', 'nails', 'makeup'].includes(activePage)
    ? 'services'
    : activePage;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-white text-[#555555] font-sans selection:bg-[#7A1F2B] selection:text-white">
        {/* Top Navigation */}
        <Header
          activePage={activePage}
          setActivePage={handlePageChange}
          salonInfo={salonInfo}
          isAdminLoggedIn={isAdminLoggedIn}
        />

        {/* Main Pages with smooth editorial fade & settle transition */}
        <main className="flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pageTransitionKey}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            >
              {activePage === 'home' && (
                <HomePage
                  setActivePage={handlePageChange}
                  salonInfo={salonInfo}
                  services={services}
                  testimonials={testimonials}
                  onSelectCategory={handleSelectCategoryFromHome}
                />
              )}

              {['styles', 'wigs', 'nails', 'makeup'].includes(activePage) && (
                <ServicesPage
                  services={services}
                  selectedCategory={selectedServiceCategory}
                  setSelectedCategory={setSelectedServiceCategory}
                />
              )}

              {activePage === 'gallery' && (
                <GalleryPage galleryItems={galleryItems} />
              )}

              {activePage === 'about' && (
                <AboutPage salonInfo={salonInfo} />
              )}

              {activePage === 'contact' && (
                <ContactPage salonInfo={salonInfo} />
              )}

              {activePage === 'admin' && (
                <AdminDashboard
                  salonInfo={salonInfo}
                  services={services}
                  galleryItems={galleryItems}
                  testimonials={testimonials}
                  onUpdateSalonInfo={handleUpdateSalonInfo}
                  onUpdateServices={handleUpdateServices}
                  onUpdateGallery={handleUpdateGallery}
                  onUpdateTestimonials={handleUpdateTestimonials}
                  onResetAll={handleResetAll}
                  isAdminLoggedIn={isAdminLoggedIn}
                  setIsAdminLoggedIn={setIsAdminLoggedIn}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer */}
        <Footer
          setActivePage={handlePageChange}
          salonInfo={salonInfo}
        />

        {/* Floating WhatsApp Action Button */}
        {activePage !== 'admin' && <FloatingWhatsApp />}
      </div>
    </MotionConfig>
  );
}
