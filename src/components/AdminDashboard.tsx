import React, { useState } from 'react';
import { 
  Lock, 
  Unlock, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  Save, 
  RotateCcw, 
  Eye, 
  EyeOff, 
  Image, 
  MessageSquare, 
  DollarSign, 
  Layers, 
  Settings, 
  Star,
  CheckCircle2
} from 'lucide-react';
import { 
  ServiceItem, 
  GalleryItem, 
  TestimonialItem, 
  SalonInfo, 
  DEFAULT_IMAGES,
  getImageDimensions
} from '../data/salonData';

interface AdminDashboardProps {
  salonInfo: SalonInfo;
  services: ServiceItem[];
  galleryItems: GalleryItem[];
  testimonials: TestimonialItem[];
  onUpdateSalonInfo: (info: SalonInfo) => void;
  onUpdateServices: (services: ServiceItem[]) => void;
  onUpdateGallery: (items: GalleryItem[]) => void;
  onUpdateTestimonials: (items: TestimonialItem[]) => void;
  onResetAll: () => void;
  isAdminLoggedIn: boolean;
  setIsAdminLoggedIn: (val: boolean) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  salonInfo,
  services,
  galleryItems,
  testimonials,
  onUpdateSalonInfo,
  onUpdateServices,
  onUpdateGallery,
  onUpdateTestimonials,
  onResetAll,
  isAdminLoggedIn,
  setIsAdminLoggedIn,
}) => {
  const [pinInput, setPinInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<'overview' | 'services' | 'pricing' | 'gallery' | 'testimonials' | 'settings'>('overview');
  const [savedMessage, setSavedMessage] = useState('');

  // Editing state for Services
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState<Partial<ServiceItem>>({});

  // Editing state for Salon Info
  const [infoForm, setInfoForm] = useState<SalonInfo>(salonInfo);

  // New gallery item input
  const [newGalleryTitle, setNewGalleryTitle] = useState('');
  const [newGalleryCategory, setNewGalleryCategory] = useState<'braids' | 'wigs' | 'nails' | 'makeup' | 'salon'>('braids');
  const [newGalleryImage, setNewGalleryImage] = useState('');
  const [newGalleryDesc, setNewGalleryDesc] = useState('');

  // New testimonial input
  const [newTestimonialName, setNewTestimonialName] = useState('');
  const [newTestimonialService, setNewTestimonialService] = useState('');
  const [newTestimonialComment, setNewTestimonialComment] = useState('');
  const [newTestimonialRating, setNewTestimonialRating] = useState(5);

  const triggerSaveNotification = (msg: string) => {
    setSavedMessage(msg);
    setTimeout(() => setSavedMessage(''), 3000);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === '1234' || pinInput === 'admin' || pinInput === 'bukslay') {
      setIsAdminLoggedIn(true);
      setLoginError('');
      setPinInput('');
    } else {
      setLoginError('Incorrect PIN. Please verify your studio manager PIN.');
    }
  };

  const handleLogout = () => {
    setIsAdminLoggedIn(false);
  };

  // Service Management Handlers
  const handleStartEditService = (service: ServiceItem) => {
    setEditingServiceId(service.id);
    setServiceForm({ ...service });
  };

  const handleSaveServiceEdit = () => {
    if (!editingServiceId) return;
    const updated = services.map((s) => (s.id === editingServiceId ? { ...s, ...serviceForm } as ServiceItem : s));
    onUpdateServices(updated);
    setEditingServiceId(null);
    triggerSaveNotification('Service updated successfully!');
  };

  const handleDeleteService = (id: string) => {
    if (window.confirm('Are you sure you want to delete this service?')) {
      const updated = services.filter((s) => s.id !== id);
      onUpdateServices(updated);
      triggerSaveNotification('Service removed.');
    }
  };

  const handleAddNewService = () => {
    const newService: ServiceItem = {
      id: `svc-${Date.now()}`,
      name: 'New Salon Service',
      category: 'braids',
      categoryLabel: 'Braiding',
      priceGHC: 200,
      startingPrice: true,
      description: 'Handcrafted salon service tailored to your styling preferences.',
      image: DEFAULT_IMAGES.braids,
      featured: false,
      enabled: true,
    };
    onUpdateServices([newService, ...services]);
    setEditingServiceId(newService.id);
    setServiceForm(newService);
    triggerSaveNotification('New service added. Please customize details.');
  };

  // Quick Price Update Handler
  const handleQuickPriceChange = (serviceId: string, newPrice: number) => {
    const updated = services.map((s) => s.id === serviceId ? { ...s, priceGHC: newPrice } : s);
    onUpdateServices(updated);
    triggerSaveNotification('Price updated.');
  };

  // Gallery Handlers
  const handleAddGalleryItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGalleryTitle.trim() || !newGalleryImage.trim()) return;
    const newItem: GalleryItem = {
      id: `gal-${Date.now()}`,
      title: newGalleryTitle.trim(),
      category: newGalleryCategory,
      categoryLabel: newGalleryCategory === 'salon' ? 'Salon Interior' : newGalleryCategory.charAt(0).toUpperCase() + newGalleryCategory.slice(1),
      image: newGalleryImage.trim(),
      description: newGalleryDesc.trim() || `${newGalleryTitle.trim()} styled at ${salonInfo.name}, ${salonInfo.city}.`,
      featured: true,
    };
    onUpdateGallery([newItem, ...galleryItems]);
    setNewGalleryTitle('');
    setNewGalleryImage('');
    setNewGalleryDesc('');
    triggerSaveNotification('Gallery photograph added!');
  };

  const handleDeleteGalleryItem = (id: string) => {
    if (window.confirm('Delete this gallery photograph?')) {
      onUpdateGallery(galleryItems.filter((g) => g.id !== id));
      triggerSaveNotification('Photo removed from gallery.');
    }
  };

  // Testimonial Handlers
  const handleAddTestimonial = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTestimonialName.trim() || !newTestimonialComment.trim()) return;
    const newItem: TestimonialItem = {
      id: `test-${Date.now()}`,
      name: newTestimonialName.trim(),
      service: newTestimonialService.trim() || 'Salon Styling',
      comment: newTestimonialComment.trim(),
      rating: newTestimonialRating,
      published: true,
    };
    onUpdateTestimonials([newItem, ...testimonials]);
    setNewTestimonialName('');
    setNewTestimonialService('');
    setNewTestimonialComment('');
    triggerSaveNotification('Testimonial published!');
  };

  const handleToggleTestimonialPublish = (id: string) => {
    const updated = testimonials.map((t) => t.id === id ? { ...t, published: !t.published } : t);
    onUpdateTestimonials(updated);
  };

  const handleDeleteTestimonial = (id: string) => {
    onUpdateTestimonials(testimonials.filter((t) => t.id !== id));
    triggerSaveNotification('Testimonial removed.');
  };

  // Settings Save Handler
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSalonInfo(infoForm);
    triggerSaveNotification('Salon website settings updated!');
  };

  if (!isAdminLoggedIn) {
    return (
      <div className="pt-16 pb-24 max-w-md mx-auto px-4">
        <div className="bg-white rounded-2xl border border-[#EEEEEE] p-8 shadow-sm text-center space-y-6">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#FAF3EE] text-[#7A1F2B] flex items-center justify-center">
            <Lock className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-serif text-2xl font-normal text-[#1A1A1A]">Salon Admin Portal</h2>
            <p className="text-xs text-[#777777] mt-1">
              Enter your manager PIN to manage services, prices, gallery photos, and website settings.
            </p>
          </div>

          {loginError && (
            <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-200">
              {loginError}
            </p>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              placeholder="Enter studio manager PIN"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              className="w-full px-4 py-3 bg-[#FAF3EE] border border-[#EEEEEE] rounded-xl text-center text-sm tracking-widest text-[#1A1A1A] focus:outline-none focus:border-[#7A1F2B]"
            />
            <button
              type="submit"
              className="editorial-btn font-ui w-full py-3 bg-[#7A1F2B] hover:bg-[#631822] text-white rounded-full text-[11px] font-semibold tracking-[0.14em] uppercase"
            >
              Sign In to Dashboard
            </button>
          </form>

          <p className="text-[11px] text-[#888888]">
            Authorized studio PIN: <strong className="text-[#1A1A1A]">1234</strong>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-8 pb-24 space-y-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Top Admin Header */}
      <div className="bg-white rounded-2xl border border-[#EEEEEE] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="font-ui text-[10px] uppercase tracking-widest font-semibold text-[#7A1F2B]">
            ADMINISTRATIVE CONSOLE
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-normal text-[#1A1A1A]">
            {salonInfo.name} Management
          </h1>
          <p className="text-xs text-[#777777]">
            Changes immediately update your live website. All bookings take place directly via WhatsApp ({salonInfo.phoneDisplay}).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onResetAll}
            className="editorial-btn px-4 py-2 bg-[#FAF3EE] hover:bg-[#F3E7DC] text-[#7A1F2B] rounded-full text-xs font-medium border border-[#EEEEEE] flex items-center gap-1.5"
            title="Restore original studio catalogue and settings"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-[#1A1A1A] hover:bg-black text-white rounded-full text-xs font-medium transition-colors"
          >
            Log Out
          </button>
        </div>
      </div>

      {savedMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          <span>{savedMessage}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#EEEEEE]">
        {[
          { id: 'overview', label: 'Overview', icon: Layers },
          { id: 'services', label: 'Services', icon: Layers },
          { id: 'pricing', label: 'Quick Pricing', icon: DollarSign },
          { id: 'gallery', label: 'Gallery Photos', icon: Image },
          { id: 'testimonials', label: 'Testimonials', icon: Star },
          { id: 'settings', label: 'Salon Settings', icon: Settings },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#7A1F2B] text-white'
                  : 'bg-white hover:bg-[#FAF3EE] text-[#555555] border border-[#EEEEEE]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-[#EEEEEE] space-y-1">
              <span className="text-[11px] text-[#888888] uppercase tracking-wider font-semibold">Total Services</span>
              <p className="font-serif text-3xl font-normal text-[#1A1A1A]">{services.length}</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-[#EEEEEE] space-y-1">
              <span className="text-[11px] text-[#888888] uppercase tracking-wider font-semibold">Active Categories</span>
              <p className="font-serif text-3xl font-normal text-[#7A1F2B]">4</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-[#EEEEEE] space-y-1">
              <span className="text-[11px] text-[#888888] uppercase tracking-wider font-semibold">Gallery Photos</span>
              <p className="font-serif text-3xl font-normal text-[#1A1A1A]">{galleryItems.length}</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-[#EEEEEE] space-y-1">
              <span className="text-[11px] text-[#888888] uppercase tracking-wider font-semibold">Published Reviews</span>
              <p className="font-serif text-3xl font-normal text-[#1A1A1A]">{testimonials.filter((t) => t.published).length}</p>
            </div>
          </div>

          <div className="bg-[#FAF3EE] rounded-2xl p-6 border border-[#EEEEEE] space-y-2">
            <h3 className="font-serif text-lg font-medium text-[#1A1A1A]">WhatsApp Booking Status</h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              Every service card, button, and header on your website directs client inquiries to: <strong>{salonInfo.phoneDisplay}</strong>.
              Messages are pre-filled with the exact service name so you know what style the client is asking for before you answer.
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: SERVICES */}
      {activeTab === 'services' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-xl font-normal text-[#1A1A1A]">Services Catalogue ({services.length})</h3>
            <button
              onClick={handleAddNewService}
              className="px-4 py-2 bg-[#7A1F2B] hover:bg-[#631822] text-white rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Service</span>
            </button>
          </div>

          {/* Edit Service Modal / Inline Form */}
          {editingServiceId && (
            <div className="bg-white rounded-2xl border-2 border-[#7A1F2B] p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#EEEEEE] pb-3">
                <h4 className="font-serif text-lg text-[#1A1A1A]">Edit Service: {serviceForm.name}</h4>
                <button
                  onClick={() => setEditingServiceId(null)}
                  className="text-xs text-[#888888] hover:text-[#1A1A1A]"
                >
                  Cancel
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Service Name</label>
                  <input
                    type="text"
                    value={serviceForm.name || ''}
                    onChange={(e) => setServiceForm({ ...serviceForm, name: e.target.value })}
                    className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs text-[#1A1A1A]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Category</label>
                  <select
                    value={serviceForm.category || 'braids'}
                    onChange={(e: any) => {
                      const cat = e.target.value;
                      const labelMap: any = {
                        braids: 'Braiding',
                        wigs: 'Wigs',
                        nails: 'Nails',
                        makeup: 'Makeup',
                      };
                      setServiceForm({ ...serviceForm, category: cat, categoryLabel: labelMap[cat] });
                    }}
                    className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs text-[#1A1A1A]"
                  >
                    <option value="braids">Braids</option>
                    <option value="wigs">Wigs & Installs</option>
                    <option value="nails">Nails</option>
                    <option value="makeup">Makeup</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Price (GH₵)</label>
                  <input
                    type="number"
                    value={serviceForm.priceGHC || 0}
                    onChange={(e) => setServiceForm({ ...serviceForm, priceGHC: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs text-[#1A1A1A]"
                  />
                </div>
              </div>

              {/* Package Options for Wigs */}
              {serviceForm.category === 'wigs' && (
                <div className="p-4 bg-[#FAF3EE] rounded-xl border border-[#EEEEEE] space-y-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="hasPackages"
                      checked={serviceForm.hasPackages || false}
                      onChange={(e) => setServiceForm({ ...serviceForm, hasPackages: e.target.checked })}
                    />
                    <label htmlFor="hasPackages" className="text-xs font-semibold text-[#1A1A1A]">
                      Enable Workmanship Only vs Full Package (Hair Included) pricing options
                    </label>
                  </div>

                  {serviceForm.hasPackages && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-semibold text-[#555555] mb-1">
                          Workmanship Only Price (GH₵)
                        </label>
                        <input
                          type="number"
                          value={serviceForm.workmanshipPriceGHC || 180}
                          onChange={(e) => setServiceForm({ ...serviceForm, workmanshipPriceGHC: Number(e.target.value) })}
                          className="w-full px-3 py-2 bg-white border border-[#EEEEEE] rounded-lg text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase font-semibold text-[#555555] mb-1">
                          Full Package Price (GH₵)
                        </label>
                        <input
                          type="number"
                          value={serviceForm.fullPackagePriceGHC || 650}
                          onChange={(e) => setServiceForm({ ...serviceForm, fullPackagePriceGHC: Number(e.target.value) })}
                          className="w-full px-3 py-2 bg-white border border-[#EEEEEE] rounded-lg text-xs"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div>
                <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Description</label>
                <textarea
                  rows={2}
                  value={serviceForm.description || ''}
                  onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                  className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs text-[#1A1A1A]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Image URL or Local Path</label>
                <input
                  type="text"
                  value={serviceForm.image || ''}
                  onChange={(e) => setServiceForm({ ...serviceForm, image: e.target.value })}
                  className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs text-[#1A1A1A]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingServiceId(null)}
                  className="px-4 py-2 border border-[#EEEEEE] text-xs rounded-full hover:bg-[#FAF3EE]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveServiceEdit}
                  className="px-6 py-2 bg-[#7A1F2B] text-white text-xs font-semibold rounded-full hover:bg-[#631822]"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {/* Service List Table */}
          <div className="bg-white rounded-2xl border border-[#EEEEEE] overflow-hidden">
            <div className="divide-y divide-[#EEEEEE]">
              {services.map((s) => (
                <div key={s.id} className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={s.image}
                      alt={s.name}
                      width={48}
                      height={48}
                      loading="lazy"
                      decoding="async"
                      className="w-12 h-12 rounded-lg object-cover bg-[#FAF3EE]"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-medium text-sm text-[#1A1A1A]">{s.name}</h4>
                      <p className="text-xs text-[#888888]">{s.categoryLabel} · GH₵ {s.priceGHC}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleStartEditService(s)}
                      className="px-3 py-1.5 bg-[#FAF3EE] hover:bg-[#F3E7DC] text-[#7A1F2B] text-xs font-medium rounded-full flex items-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      onClick={() => handleDeleteService(s.id)}
                      className="p-1.5 text-red-600 hover:bg-red-50 rounded-full"
                      title="Delete service"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: QUICK PRICING */}
      {activeTab === 'pricing' && (
        <div className="bg-white rounded-2xl border border-[#EEEEEE] p-6 space-y-4">
          <div>
            <h3 className="font-serif text-xl font-normal text-[#1A1A1A]">Quick Price Editor</h3>
            <p className="text-xs text-[#777777]">
              Instantly adjust your rates in Ghana Cedis (GH₵). Changes update across all service cards and lookbook items.
            </p>
          </div>

          <div className="divide-y divide-[#EEEEEE]">
            {services.map((service) => (
              <div key={service.id} className="py-3 flex items-center justify-between gap-4 text-xs">
                <div>
                  <p className="font-medium text-[#1A1A1A]">{service.name}</p>
                  <span className="text-[#888888]">{service.categoryLabel}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#7A1F2B]">GH₵</span>
                  <input
                    type="number"
                    value={service.priceGHC}
                    onChange={(e) => handleQuickPriceChange(service.id, Number(e.target.value))}
                    className="w-24 px-2 py-1 bg-[#FAF3EE] border border-[#EEEEEE] rounded text-right font-medium text-xs text-[#1A1A1A]"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: GALLERY */}
      {activeTab === 'gallery' && (
        <div className="space-y-6">
          {/* Add Photo Form */}
          <div className="bg-white rounded-2xl border border-[#EEEEEE] p-6 space-y-4">
            <h3 className="font-serif text-xl font-normal text-[#1A1A1A]">Add Photo to Gallery</h3>
            <form onSubmit={handleAddGalleryItem} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Knotless with Beads"
                  value={newGalleryTitle}
                  onChange={(e) => setNewGalleryTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Category</label>
                <select
                  value={newGalleryCategory}
                  onChange={(e: any) => setNewGalleryCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs"
                >
                  <option value="braids">Braids</option>
                  <option value="wigs">Wigs</option>
                  <option value="nails">Nails</option>
                  <option value="makeup">Makeup</option>
                  <option value="salon">Salon Interior</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Photo URL or Path</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. /images/filename.webp or web URL"
                  value={newGalleryImage}
                  onChange={(e) => setNewGalleryImage(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs"
                />
              </div>

              <div className="sm:col-span-4 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#7A1F2B] hover:bg-[#631822] text-white rounded-full text-xs font-semibold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add to Gallery</span>
                </button>
              </div>
            </form>
          </div>

          {/* Current Gallery Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {galleryItems.map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-[#EEEEEE] p-2 space-y-2 relative group">
                <div className="h-44 rounded-lg overflow-hidden bg-[#FAF3EE]">
                  <img
                    src={item.image}
                    alt={item.title}
                    width={getImageDimensions(item.image).width}
                    height={getImageDimensions(item.image).height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex items-center justify-between px-1">
                  <div>
                    <span className="text-[10px] text-[#7A1F2B] font-semibold uppercase">{item.categoryLabel}</span>
                    <h5 className="font-medium text-xs text-[#1A1A1A] truncate max-w-[130px]">{item.title}</h5>
                  </div>
                  <button
                    onClick={() => handleDeleteGalleryItem(item.id)}
                    className="p-1 text-red-600 hover:bg-red-50 rounded"
                    title="Delete photo"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: TESTIMONIALS */}
      {activeTab === 'testimonials' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-[#EEEEEE] p-6 space-y-4">
            <h3 className="font-serif text-xl font-normal text-[#1A1A1A]">Add Verified Client Review</h3>
            <form onSubmit={handleAddTestimonial} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Client Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Zenabu I."
                  value={newTestimonialName}
                  onChange={(e) => setNewTestimonialName(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Service Received</label>
                <input
                  type="text"
                  placeholder="e.g. Knotless Braids"
                  value={newTestimonialService}
                  onChange={(e) => setNewTestimonialService(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Star Rating (1-5)</label>
                <select
                  value={newTestimonialRating}
                  onChange={(e) => setNewTestimonialRating(Number(e.target.value))}
                  className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs"
                >
                  <option value={5}>5 Stars (★★★★★)</option>
                  <option value={4}>4 Stars (★★★★☆)</option>
                  <option value={3}>3 Stars (★★★☆☆)</option>
                </select>
              </div>

              <div className="sm:col-span-3">
                <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Client Review Quote</label>
                <textarea
                  rows={2}
                  required
                  placeholder="What did the client say about their braids or salon experience?"
                  value={newTestimonialComment}
                  onChange={(e) => setNewTestimonialComment(e.target.value)}
                  className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs"
                />
              </div>

              <div className="sm:col-span-3 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#7A1F2B] hover:bg-[#631822] text-white rounded-full text-xs font-semibold flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Publish Testimonial</span>
                </button>
              </div>
            </form>
          </div>

          {/* Testimonial List */}
          <div className="bg-white rounded-2xl border border-[#EEEEEE] divide-y divide-[#EEEEEE]">
            {testimonials.map((t) => (
              <div key={t.id} className="p-4 flex items-center justify-between gap-4 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <strong className="text-[#1A1A1A]">{t.name}</strong>
                    <span className="text-[#888888]">({t.service})</span>
                    <span className="text-[#7A1F2B]">{'★'.repeat(t.rating)}</span>
                  </div>
                  <p className="text-[#555555] italic mt-1">"{t.comment}"</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleToggleTestimonialPublish(t.id)}
                    className="p-1.5 rounded-full hover:bg-[#FAF3EE] text-[#555555]"
                    title={t.published ? 'Hide from public' : 'Publish to public'}
                  >
                    {t.published ? <Eye className="w-4 h-4 text-[#7A1F2B]" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => handleDeleteTestimonial(t.id)}
                    className="p-1.5 text-red-600 hover:bg-red-50 rounded-full"
                    title="Delete review"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: SALON SETTINGS */}
      {activeTab === 'settings' && (
        <form onSubmit={handleSaveSettings} className="bg-white rounded-2xl border border-[#EEEEEE] p-6 space-y-6">
          <div>
            <h3 className="font-serif text-xl font-normal text-[#1A1A1A]">Website & Contact Information</h3>
            <p className="text-xs text-[#777777]">
              Update the business name, WhatsApp contact number, address, and policies across the site.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Salon Name</label>
              <input
                type="text"
                value={infoForm.name}
                onChange={(e) => setInfoForm({ ...infoForm, name: e.target.value })}
                className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">WhatsApp Number (e.g. 233557013291)</label>
              <input
                type="text"
                value={infoForm.whatsappNumber}
                onChange={(e) => setInfoForm({ ...infoForm, whatsappNumber: e.target.value, phoneRaw: `+${e.target.value}` })}
                className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Phone Display</label>
              <input
                type="text"
                value={infoForm.phoneDisplay}
                onChange={(e) => setInfoForm({ ...infoForm, phoneDisplay: e.target.value })}
                className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Email</label>
              <input
                type="email"
                value={infoForm.email}
                onChange={(e) => setInfoForm({ ...infoForm, email: e.target.value })}
                className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Physical Location Address</label>
              <input
                type="text"
                value={infoForm.location}
                onChange={(e) => setInfoForm({ ...infoForm, location: e.target.value })}
                className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Weekday Hours</label>
              <input
                type="text"
                value={infoForm.openingHours.weekdays}
                onChange={(e) => setInfoForm({
                  ...infoForm,
                  openingHours: { ...infoForm.openingHours, weekdays: e.target.value }
                })}
                className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Saturday Hours</label>
              <input
                type="text"
                value={infoForm.openingHours.saturday}
                onChange={(e) => setInfoForm({
                  ...infoForm,
                  openingHours: { ...infoForm.openingHours, saturday: e.target.value }
                })}
                className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-semibold text-[#555555] uppercase mb-1">Deposit Policy Note</label>
              <textarea
                rows={2}
                value={infoForm.policies.deposit}
                onChange={(e) => setInfoForm({
                  ...infoForm,
                  policies: { ...infoForm.policies, deposit: e.target.value }
                })}
                className="w-full px-3 py-2 bg-[#FAF3EE] border border-[#EEEEEE] rounded-lg text-xs"
              />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-7 py-3 bg-[#7A1F2B] hover:bg-[#631822] text-white rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Save Website Settings</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
