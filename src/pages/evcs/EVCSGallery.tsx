import React, { useState, useEffect } from 'react';
import { EVCSNavbar } from '../../components/evcs/EVCSNavbar';
import { EVCSFooter } from '../../components/evcs/EVCSFooter';
import { Camera, Eye, X, ChevronLeft, ChevronRight, Zap } from 'lucide-react';

interface GalleryItem {
  id: number;
  title: string;
  category: 'stations' | 'hardware' | 'showrooms' | 'operations';
  categoryLabel: string;
  imageUrl: string;
  desc: string;
}

export const EVCSGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: 'Turnkey Commercial EV Charging Plaza',
      category: 'stations',
      categoryLabel: 'Charging Plaza',
      imageUrl: '/images/evcs-cover-banner.jpg',
      desc: 'Multi-bay highway charging plaza equipped with high-power DC fast dispensers and solar canopy integration.',
    },
    {
      id: 2,
      title: 'HyperCharge 360kW DC Ultra-Fast Dispenser',
      category: 'hardware',
      categoryLabel: 'DC Fast Hardware',
      imageUrl: '/images/evcs-hardware/hypercharge-360.jpg',
      desc: 'Next-generation 360kW liquid-cooled dispenser delivering 10% to 80% charge in under 18 minutes.',
    },
    {
      id: 3,
      title: 'RapidPulse 180kW Commercial Charging Station',
      category: 'hardware',
      categoryLabel: 'Dual-Gun DC',
      imageUrl: '/images/evcs-hardware/rapidpulse-180.jpg',
      desc: 'Dual-gun dynamic load sharing fast charger engineered for fleet hubs and retail parking plazas.',
    },
    {
      id: 4,
      title: 'UrbanFleet 60kW City Hub Dispenser',
      category: 'hardware',
      categoryLabel: 'Urban Fast Charger',
      imageUrl: '/images/evcs-hardware/urbanfleet-60.jpg',
      desc: 'Compact footprint 60kW DC station designed for commercial depots, malls, and fleet operations.',
    },
    {
      id: 5,
      title: 'MegaDepot Pantograph 600kW Heavy Duty Charging',
      category: 'hardware',
      categoryLabel: 'Heavy Transit',
      imageUrl: '/images/evcs-hardware/megadepot-600.jpg',
      desc: 'Automated top-down pantograph and heavy-duty bus depot charging infrastructure with automated connection.',
    },
    {
      id: 6,
      title: 'ProWall 22kW Smart AC Destination Charger',
      category: 'hardware',
      categoryLabel: 'AC Destination',
      imageUrl: '/images/evcs-hardware/prowall-22.jpg',
      desc: 'OCPP 2.0.1 compliant three-phase AC wallbox with dynamic RFID authentication and solar diversion.',
    },
    {
      id: 7,
      title: 'Highway Rapid Charging Hub Network',
      category: 'stations',
      categoryLabel: 'Highway Hub',
      imageUrl: '/images/evcs-hero-modern.jpg',
      desc: '24/7 monitored charging station along key national transit corridors with 99.85% uptime guarantee.',
    },
    {
      id: 8,
      title: 'Field Operations & Certified Technician Telemetry',
      category: 'operations',
      categoryLabel: 'Field Operations',
      imageUrl: '/images/evcs-about-charging-man.jpg',
      desc: 'On-site technical engineers performing safety calibration, isolation testing, and firmware updates.',
    },
    {
      id: 9,
      title: 'Vivtron EVCS Turnkey Engineering & NOC Team',
      category: 'operations',
      categoryLabel: 'Operations Team',
      imageUrl: '/images/evcs-about-team.jpg',
      desc: 'Dedicated operations and maintenance team managing thousands of connected charging sessions daily.',
    },
    {
      id: 10,
      title: 'Dual-Gun Commercial Fast Charging Terminal',
      category: 'stations',
      categoryLabel: 'Dual Connector',
      imageUrl: '/images/evcs-card.png',
      desc: 'CCS2 compliant dual-dispenser unit equipped with high-contrast sun-readable touch interface.',
    },
    {
      id: 11,
      title: 'Smart BMS & Power Conversion Telemetry Unit',
      category: 'hardware',
      categoryLabel: 'Power Electronics',
      imageUrl: '/images/bms-600x333.jpg',
      desc: 'Microprocessor-controlled battery management module with continuous thermal monitoring.',
    },
    {
      id: 12,
      title: 'High-Torque Traction & Charging Power Electronics',
      category: 'hardware',
      categoryLabel: 'Power Tech',
      imageUrl: '/images/dc-motors.png',
      desc: 'Industrial-grade power rectification modules designed for extreme ambient operating conditions.',
    },
    {
      id: 13,
      title: 'Vivtron Experience Center & Customer Lounge',
      category: 'showrooms',
      categoryLabel: 'Showroom',
      imageUrl: '/images/shoor1.JPG',
      desc: 'Authorized flagship showroom displaying ready-to-deploy vehicle hardware and charging systems.',
    },
    {
      id: 14,
      title: 'Regional EV & Charging Distribution Center',
      category: 'showrooms',
      categoryLabel: 'Distribution Hub',
      imageUrl: '/images/shoor3.JPG',
      desc: 'Comprehensive regional stock distribution facility ensuring genuine spare parts availability.',
    },
    {
      id: 15,
      title: 'Vivtron Partner & Franchise Leadership Assembly',
      category: 'showrooms',
      categoryLabel: 'Corporate Event',
      imageUrl: '/images/sho4.jpeg',
      desc: 'Annual business leadership conference recognizing franchisee partners and technical directors.',
    },
    {
      id: 16,
      title: 'Commercial Fleet Charging & Vehicle Showcase',
      category: 'stations',
      categoryLabel: 'Fleet Integration',
      imageUrl: '/images/sho5.jpeg',
      desc: 'Turnkey solar canopy charging zone integrated with electric auto-rickshaws and urban fleet units.',
    },
    {
      id: 17,
      title: 'Modern NOC Reception & Client Helpdesk',
      category: 'showrooms',
      categoryLabel: 'Operations Reception',
      imageUrl: '/images/sho1.jpg',
      desc: 'Central customer care and NOC monitoring operations desk providing round-the-clock driver assistance.',
    },
    {
      id: 18,
      title: 'High-Precision Charging Subassembly Testing',
      category: 'operations',
      categoryLabel: 'Quality Control',
      imageUrl: '/images/media3.jpeg',
      desc: 'Rigorous high-voltage dielectric insulation testing and quality compliance audit on production floor.',
    },
  ];

  const categories = [
    { key: 'all', label: 'All Photos' },
    { key: 'stations', label: 'Charging Stations' },
    { key: 'hardware', label: 'Hardware & Chargers' },
    { key: 'operations', label: 'Field Operations & NOC' },
    { key: 'showrooms', label: 'Experience Centers' },
  ];

  const filteredItems =
    activeCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  // Lightbox keyboard navigation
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
          prev !== null
            ? (prev - 1 + filteredItems.length) % filteredItems.length
            : null
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const currentLightboxItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col selection:bg-[#082B59] selection:text-white transition-colors duration-200">
      <EVCSNavbar />

      <main className="flex-1 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#082B59]/10 dark:bg-blue-950/60 border border-[#082B59]/20 dark:border-blue-800/60 text-[#082B59] dark:text-blue-300 text-xs sm:text-sm font-bold uppercase tracking-wider mb-4 shadow-xs">
              <Camera className="w-4 h-4 text-[#35C759]" />
              <span>EVCS Visual Archive & Infrastructure</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
              Vivtron <span className="text-[#082B59] dark:text-blue-400">Charging Infrastructure</span> Gallery
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              Explore our turnkey charging plazas, DC ultra-fast dispensers, network operations telemetry, and field deployment teams powering India's electric transition.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 mb-10 sm:mb-12">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => {
                  setActiveCategory(cat.key);
                  setLightboxIndex(null);
                }}
                className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer shadow-xs ${
                  activeCategory === cat.key
                    ? 'bg-[#082B59] dark:bg-blue-600 text-white shadow-md shadow-[#082B59]/25 scale-105'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[#082B59] dark:hover:border-blue-500 hover:text-[#082B59] dark:hover:text-blue-400'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Gallery Count Info */}
          <div className="flex items-center justify-between text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6 px-1">
            <span className="font-medium">
              Showing <span className="font-bold text-slate-800 dark:text-slate-200">{filteredItems.length}</span> photographs
            </span>
            <span className="text-xs hidden sm:inline-block text-[#35C759] font-bold">
              • Click any image to view in High-Definition Lightbox
            </span>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                onClick={() => setLightboxIndex(index)}
                className="group cursor-pointer rounded-2xl sm:rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#082B59]/10 transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
              >
                {/* Image Container with Zoom effect */}
                <div className="relative w-full h-56 sm:h-60 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                  />
                  {/* Category Pill Tag */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-white/90 dark:bg-slate-900/90 text-[#082B59] dark:text-blue-400 shadow-sm backdrop-blur-xs">
                      <Zap className="w-3 h-3 text-[#35C759]" />
                      <span>{item.categoryLabel}</span>
                    </span>
                  </div>

                  {/* Hover Overlay with Eye Icon */}
                  <div className="absolute inset-0 bg-[#082B59]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                    <span className="p-3 rounded-full bg-white dark:bg-slate-900 text-[#082B59] dark:text-white shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <Eye className="w-5 h-5 text-[#35C759]" />
                    </span>
                  </div>
                </div>

                {/* Card Text Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#082B59] dark:group-hover:text-blue-400 transition-colors line-clamp-1 font-heading">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-[#082B59] dark:text-blue-400 font-bold">
                    <span>View HD Photo</span>
                    <span className="text-slate-400 font-mono">#{item.id}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Lightbox Modal */}
      {currentLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Close Button */}
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 sm:top-7 sm:right-7 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition cursor-pointer z-50"
            title="Close"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) =>
                prev !== null
                  ? (prev - 1 + filteredItems.length) % filteredItems.length
                  : null
              );
            }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer z-50"
            title="Previous"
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
            title="Next"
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
                <span className="inline-block px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-100 text-[#082B59] dark:bg-blue-950 dark:text-blue-300 mb-2">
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

      <EVCSFooter />
    </div>
  );
};
