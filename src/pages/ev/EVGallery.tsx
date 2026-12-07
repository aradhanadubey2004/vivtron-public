import React, { useState, useEffect } from 'react';
import { EVNavbar } from '../../components/ev/EVNavbar';
import { EVFooter } from '../../components/ev/EVFooter';
import { Camera, Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryItem {
  id: number;
  title: string;
  category: 'showrooms' | 'vehicles' | 'production' | 'tech';
  categoryLabel: string;
  imageUrl: string;
  desc: string;
}

export const EVGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // 23 Authentic Vivtron Photographs from Showrooms, Production Floor, Fleet and Vehicle Hardware
  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: 'Vivtron Flagship Showroom & Grand Launch',
      category: 'showrooms',
      categoryLabel: 'Showroom',
      imageUrl: '/images/shoor1.JPG',
      desc: 'Authorized Vivtron showroom displaying ready-to-deliver electric scooters with celebratory balloon decor.',
    },
    {
      id: 2,
      title: 'Vivtron Customer Experience Lounge',
      category: 'showrooms',
      categoryLabel: 'Showroom',
      imageUrl: '/images/shoor2.JPG',
      desc: 'Retail showroom showcase with lifestyle branding posters and customer delivery lounge.',
    },
    {
      id: 3,
      title: 'Vivtron Leadership & Partner Award Ceremony',
      category: 'showrooms',
      categoryLabel: 'Event',
      imageUrl: '/images/sho4.jpeg',
      desc: 'Directors and leadership presenting franchise partnerships and performance awards.',
    },
    {
      id: 4,
      title: 'Vivtron Nexo Commercial Auto & Canopy Display',
      category: 'vehicles',
      categoryLabel: 'Electric Vehicle',
      imageUrl: '/images/sho5.jpeg',
      desc: 'Green canopy outdoor display showcasing Vivtron electric passenger rickshaw and city scooters.',
    },
    {
      id: 5,
      title: 'Vivtron Nexo Regional Distribution Center',
      category: 'showrooms',
      categoryLabel: 'Showroom',
      imageUrl: '/images/shoor3.JPG',
      desc: 'Spacious showroom warehouse with Vivtron Nexo wall art and delivery-ready inventory.',
    },
    {
      id: 6,
      title: 'Vivtron Multi-City Dealership Stock Display',
      category: 'showrooms',
      categoryLabel: 'Showroom',
      imageUrl: '/images/shoor4.JPG',
      desc: 'Extensive showroom inventory line-up for high-demand festive customer bookings.',
    },
    {
      id: 7,
      title: 'Vivtron Modern Dealership & Reception',
      category: 'showrooms',
      categoryLabel: 'Showroom',
      imageUrl: '/images/sho1.jpg',
      desc: 'Contemporary dealership layout with merchandise shelves and client service desks.',
    },
    {
      id: 8,
      title: 'Vivtron Nexo Multi-Color Fleet Lineup',
      category: 'vehicles',
      categoryLabel: 'Electric Vehicle',
      imageUrl: '/images/sho2.jpeg',
      desc: 'Stunning fleet of Vivtron Nexo electric scooters lined up in pearl white, gloss black, and metallic green.',
    },
    {
      id: 9,
      title: 'High-Impact Fairing & Body Parts Inventory',
      category: 'production',
      categoryLabel: 'Factory & Assembly',
      imageUrl: '/images/media4.jpeg',
      desc: 'Raw body panels, color-coated fairings and lighting enclosures ready for assembly.',
    },
    {
      id: 10,
      title: 'Vivtron Scooter Chassis & Frame Assembly Line',
      category: 'production',
      categoryLabel: 'Factory & Assembly',
      imageUrl: '/images/media3.jpeg',
      desc: 'Reinforced tubular steel chassis line-up undergoing precision alignment and weld quality checks.',
    },
    {
      id: 11,
      title: 'Dual-Tone Sport Series Electric Scooters',
      category: 'vehicles',
      categoryLabel: 'Electric Vehicle',
      imageUrl: '/images/media2.jpeg',
      desc: 'Dual-tone white and racing red Vivtron city scooters ready for road dispatch.',
    },
    {
      id: 12,
      title: 'Vivtron Team Road Testing & Delivery Ride',
      category: 'vehicles',
      categoryLabel: 'Road Test',
      imageUrl: '/images/media1.jpeg',
      desc: 'Vivtron personnel riding black, silver and blue scooters during pre-delivery field inspection.',
    },
    {
      id: 13,
      title: 'Vivtron Electric Blue City Cruiser',
      category: 'vehicles',
      categoryLabel: 'Electric Vehicle',
      imageUrl: '/images/co1.jpg',
      desc: 'Striking metallic blue bodywork with high-illumination quad LED headlamp.',
    },
    {
      id: 14,
      title: 'Ergonomic Cushion Seat with Vivtron Signature Logo',
      category: 'tech',
      categoryLabel: 'Design & Comfort',
      imageUrl: '/images/co2.jpg',
      desc: 'High-density foam saddle with embroidered Vivtron branding and rear passenger grab rail.',
    },
    {
      id: 15,
      title: 'Aerodynamic Front Apron with Brand Graphic',
      category: 'tech',
      categoryLabel: 'Design & Finish',
      imageUrl: '/images/co3.jpg',
      desc: 'Gloss piano black apron with aerodynamic cowl and bright amber racing decals.',
    },
    {
      id: 16,
      title: 'Vivtron 66 Series Rear Quarter Styling',
      category: 'tech',
      categoryLabel: 'Design & Finish',
      imageUrl: '/images/co4.jpg',
      desc: 'Sleek rear flank badging with integrated rear suspension and safety reflectors.',
    },
    {
      id: 17,
      title: 'Digital Multi-Information Instrument Cluster',
      category: 'tech',
      categoryLabel: 'Technology',
      imageUrl: '/images/ro.1.jpg',
      desc: 'Ultra-bright digital console showing gear mode, live speed, and multi-segment battery gauge.',
    },
    {
      id: 18,
      title: 'Hydraulic Front Disc Brake & Telescopic Fork',
      category: 'tech',
      categoryLabel: 'Safety & Hardware',
      imageUrl: '/images/ro2.jpg',
      desc: 'Drilled ventilated disc rotor with twin-pot caliper and heavy-duty dust-sealed fork.',
    },
    {
      id: 19,
      title: 'Twin-Beam Aerodynamic Headlamp Cluster',
      category: 'tech',
      categoryLabel: 'Lighting',
      imageUrl: '/images/ro3.jpeg',
      desc: 'High-efficiency headlamp assembly with wide-angle road throw for safe night rides.',
    },
    {
      id: 20,
      title: 'Precision Handlebar & Control Console',
      category: 'tech',
      categoryLabel: 'Controls',
      imageUrl: '/images/ro4.jpg',
      desc: 'Ergonomic switchgear with mirror mounts and gloss black wind deflector.',
    },
    {
      id: 21,
      title: 'Weatherproof Smart LCD Speedometer',
      category: 'tech',
      categoryLabel: 'Technology',
      imageUrl: '/images/ro5.jpg',
      desc: 'IP67 rated digital display unit calibrated for Indian monsoon and weather conditions.',
    },
    {
      id: 22,
      title: 'Heavy-Duty Front Wheel & Tubeless Radial Tyre',
      category: 'tech',
      categoryLabel: 'Hardware',
      imageUrl: '/images/galleryimg2.jpg',
      desc: 'Alloy rim assembly paired with puncture-resistant high-grip road tyre.',
    },
    {
      id: 23,
      title: 'Aggressive Signature LED DRL Daytime Running Lamp',
      category: 'tech',
      categoryLabel: 'Lighting',
      imageUrl: '/images/galleryimg3.jpg',
      desc: 'Striking V-shaped LED light signature for enhanced daytime road visibility.',
    },
  ];

  const categories = [
    { id: 'all', label: 'All Photos (23)' },
    { id: 'showrooms', label: 'Showrooms & Dealerships' },
    { id: 'vehicles', label: 'Electric Vehicles & Fleet' },
    { id: 'production', label: 'Factory & Assembly' },
    { id: 'tech', label: 'Features & Technology' },
  ];

  const filteredItems = activeCategory === 'all'
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeCategory);

  // Keyboard navigation for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev !== null ? (prev + 1) % filteredItems.length : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : null
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const currentLightboxItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="min-h-screen bg-[#F9FCF5] dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans selection:bg-[#4D9900] selection:text-white transition-colors duration-200">
      <EVNavbar />

      <main className="flex-1 pb-20">
        {/* Hero Header Banner */}
        <section className="bg-[#022353] dark:bg-slate-900 text-white py-16 sm:py-20 px-4 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#4D9900_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-lime-300 border border-white/15 backdrop-blur-md mb-4">
              <Camera className="w-3.5 h-3.5" />
              <span>Real Media & Field Installations</span>
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-heading mt-2 mb-4">
              Vivtron Electric Vehicles Gallery
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Explore authentic photographs from our factory assembly floors, authorized dealership showrooms, vehicle fleets, and cutting-edge electric hardware components.
            </p>
          </div>
        </section>

        {/* Content Container */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          {/* Category Filter Pills */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap mb-10">
            {categories.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer shadow-xs ${
                    active
                      ? 'bg-[#4D9900] text-white shadow-md shadow-[#4D9900]/25 scale-105'
                      : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-[#4D9900] dark:hover:text-lime-400 border border-slate-200 dark:border-slate-700 hover:border-[#4D9900]/40'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between mb-6 px-2 text-xs text-slate-500 dark:text-slate-400">
            <span>Showing <strong className="text-slate-900 dark:text-white font-bold">{filteredItems.length}</strong> photo{filteredItems.length === 1 ? '' : 's'}</span>
            <span className="hidden sm:inline">Click any photo to view full resolution in Lightbox</span>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                onClick={() => setLightboxIndex(index)}
                className="group cursor-pointer rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:shadow-slate-300/40 dark:hover:shadow-black/50 transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />

                  {/* Category Pill Tag */}
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide uppercase bg-[#022353]/90 text-white backdrop-blur-md shadow-sm">
                    {item.categoryLabel}
                  </span>

                  {/* Eye View Indicator */}
                  <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-[#4D9900] text-white flex items-center justify-center shadow-lg shadow-black/25 opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-200">
                    <Eye className="w-5 h-5" />
                  </div>
                </div>

                {/* Card Details */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-[#4D9900] dark:group-hover:text-lime-400 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-[#4D9900] dark:text-lime-400 font-bold">
                    <span>View Image</span>
                    <span>→</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Lightbox Fullscreen Modal */}
      {currentLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Close Button */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer z-50"
            title="Close (Esc)"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) =>
                prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : null
              );
            }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer z-50"
            title="Previous (Left arrow)"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) =>
                prev !== null ? (prev + 1) % filteredItems.length : null
              );
            }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer z-50"
            title="Next (Right arrow)"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Modal Container */}
          <div
            className="max-w-4xl w-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl relative z-40 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image */}
            <div className="relative bg-slate-950 flex items-center justify-center max-h-[60vh] overflow-hidden">
              <img
                src={currentLightboxItem.imageUrl}
                alt={currentLightboxItem.title}
                className="w-full h-auto max-h-[60vh] object-contain"
              />
            </div>

            {/* Description Details */}
            <div className="p-6 sm:p-7 bg-white dark:bg-slate-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-lime-100 text-[#4D9900] dark:bg-lime-950 dark:text-lime-300 mb-2">
                  {currentLightboxItem.categoryLabel}
                </span>
                <h2 className="text-xl font-extrabold text-slate-900 dark:text-white font-heading">
                  {currentLightboxItem.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-2xl">
                  {currentLightboxItem.desc}
                </p>
              </div>

              <div className="shrink-0 text-xs text-slate-400 font-mono">
                {lightboxIndex + 1} / {filteredItems.length}
              </div>
            </div>
          </div>
        </div>
      )}

      <EVFooter />
    </div>
  );
};
