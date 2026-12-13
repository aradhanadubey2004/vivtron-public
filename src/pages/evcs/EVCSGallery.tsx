import React, { useState, useEffect } from 'react';
import { EVCSNavbar } from '../../components/evcs/EVCSNavbar';
import { EVCSFooter } from '../../components/evcs/EVCSFooter';
import { Eye, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryItem {
  id: number;
  title: string;
  category: 'stations' | 'hardware' | 'showrooms' | 'operations';
  categoryLabel: string;
  imageUrl: string;
  imagePosition?: string;
  desc: string;
}

export const EVCSGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 24,
      title: 'Vivtron 120kW Charging Hub Red Carpet Launch',
      category: 'stations',
      categoryLabel: 'Station Launch',
      imageUrl: '/images/gallery/vivtron-120kw-station-red-carpet.jpg',
      imagePosition: 'center 22%',
      desc: 'Festive red carpet setup for the Vivtron 120kW DC fast charging station inauguration.',
    },
    {
      id: 25,
      title: 'Vivtron 120kW Fast Charger & Partner Visit',
      category: 'hardware',
      categoryLabel: '120kW DC',
      imageUrl: '/images/gallery/vivtron-120kw-station-partner.jpg',
      imagePosition: 'center 20%',
      desc: 'Partner inspecting the newly deployed Vivtron 120kW dual-gun commercial charging terminal.',
    },
    {
      id: 26,
      title: 'Vivtron Leadership & Guests Station Launch',
      category: 'operations',
      categoryLabel: 'Inauguration',
      imageUrl: '/images/gallery/vivtron-station-launch-group.jpg',
      imagePosition: 'center 20%',
      desc: 'Vivtron founders, team, and dignitaries commemorating the new fast charging station launch.',
    },
    {
      id: 19,
      title: 'Vivtron 120kW EVCS Grand Inauguration',
      category: 'stations',
      categoryLabel: 'Inauguration',
      imageUrl: '/images/gallery/vivtron-station-launch-1.jpg',
      imagePosition: 'center 20%',
      desc: 'Leadership and guests celebrating the grand inauguration of the Vivtron fast charging hub.',
    },
    {
      id: 20,
      title: 'Directors Inspecting Dual-Gun DC Charger',
      category: 'hardware',
      categoryLabel: 'Dual-Gun DC',
      imageUrl: '/images/gallery/vivtron-station-directors-guns.jpg',
      imagePosition: 'center 20%',
      desc: 'Vivtron founders showcasing high-speed dual CCS2 charging connectors at the launch event.',
    },
    {
      id: 21,
      title: 'Vivtron Fast Charging Hub Welcome Ceremony',
      category: 'stations',
      categoryLabel: 'Station Launch',
      imageUrl: '/images/gallery/vivtron-station-launch-2.jpg',
      imagePosition: 'center 20%',
      desc: 'Partners and dignitaries welcomed with floral bouquets at the newly launched Vivtron station.',
    },
    {
      id: 22,
      title: 'Vivtron 120kW Fast Charging Dispenser',
      category: 'hardware',
      categoryLabel: '120kW DC',
      imageUrl: '/images/gallery/vivtron-120kw-charger-showcase.jpg',
      imagePosition: 'center 20%',
      desc: 'On-site showcase of Vivtron 120kW dual-gun commercial DC fast charging station.',
    },
    {
      id: 23,
      title: 'Vivtron Launch & Operations Team',
      category: 'operations',
      categoryLabel: 'Team',
      imageUrl: '/images/gallery/vivtron-station-team.jpg',
      imagePosition: 'center 20%',
      desc: 'Vivtron leadership and operations team gathered at the inaugurated charging facility.',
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
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white font-heading tracking-tight">
              Vivtron <span className="text-[#082B59] dark:text-blue-400">Charging Infrastructure</span> Gallery
            </h1>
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
                    style={{ objectPosition: item.imagePosition || 'center' }}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                  />

                  {/* Hover Overlay with Eye Icon */}
                  <div className="absolute inset-0 bg-[#082B59]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                    <span className="p-3 rounded-full bg-white dark:bg-slate-900 text-[#082B59] dark:text-white shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <Eye className="w-5 h-5 text-[#35C759]" />
                    </span>
                  </div>
                </div>

                {/* Card Title */}
                <div className="px-5 py-4">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#082B59] dark:group-hover:text-blue-400 transition-colors line-clamp-1 font-heading">
                    {item.title}
                  </h3>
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
