import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { EVCSNavbar } from '../../components/evcs/EVCSNavbar';
import { EVCSFooter } from '../../components/evcs/EVCSFooter';
import { api } from '../../services/api';
import { Product } from '../../types';
import { ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import AOS from 'aos';

const fallbackImageMap: Record<string, string> = {
  'PROD-VIV-80': '/images/evcs/2026/05/FastCharge-Express-01-1-768x512-1.webp',
  'PROD-VIV-120': '/images/gallery/vivtron-120kw-station-red-carpet.jpg',
  'PROD-VIV-240': '/images/evcs-solutions/retail-mall-charging.jpg',
  'PROD-VIV-360': '/images/evcs-hardware/hypercharge-360.jpg',
  'PROD-VIV-HUB-1000': '/images/evcs-cover-banner.jpg',
  'PROD-VIV-HUB-2000': '/images/evcs-solutions/highway-supercharger.jpg',
  'Commercial Hub': '/images/evcs-cover-banner.jpg',
  'DC Fast': '/images/evcs-hardware/hypercharge-360.jpg',
};

const HIDDEN_CATEGORIES = new Set(['ac wallbox', 'fleet depot']);
const HIDDEN_PRODUCT_CODES = new Set([
  'PROD-VIV-22',
  'PROD-VIV-HOME-7',
  'PROD-VIV-DEPOT',
  'PROD-VIV-DEPOT-120',
]);

const isVisibleProduct = (p: Product): boolean => {
  const cat = (p.category || '').trim().toLowerCase();
  const code = (p.product_code || '').trim().toUpperCase();
  return !HIDDEN_CATEGORIES.has(cat) && !HIDDEN_PRODUCT_CODES.has(code);
};

const defaultProducts: Product[] = [
  {
    id: 1,
    product_code: 'PROD-VIV-80',
    name: 'Vivtron RapidCharge 80 kW',
    category: 'DC Fast',
    power_rating: '80 kW DC Fast',
    price: 16500.00,
    stock_status: 'In Stock',
    description: 'High-efficiency 80 kW dual-gun CCS2 DC fast charger engineered for urban hubs, commercial complexes, and highway pit-stops.',
    specs: { voltage: '200-1000V DC', efficiency: '95.5%', screen: '10.1" Touch Display', cableLength: '5.0m Dual CCS2', protocol: 'OCPP 1.6J / 2.0.1' },
    image: '/images/evcs/2026/05/FastCharge-Express-01-1-768x512-1.webp'
  },
  {
    id: 2,
    product_code: 'PROD-VIV-120',
    name: 'Vivtron FastCharge 120 kW',
    category: 'DC Fast',
    power_rating: '120 kW DC Fast',
    price: 22500.00,
    stock_status: 'In Stock',
    description: 'Flagship 120 kW DC fast charging station with simultaneous dual-vehicle dynamic load sharing and rugged all-weather IP55 enclosure.',
    specs: { voltage: '200-1000V DC', efficiency: '95.8%', screen: '10.1" Sunlight Readable', cableLength: '5.0m Dual CCS2', protocol: 'OCPP 1.6J / 2.0.1' },
    image: '/images/gallery/vivtron-120kw-station-red-carpet.jpg'
  },
  {
    id: 3,
    product_code: 'PROD-VIV-240',
    name: 'Vivtron UltraCharge 240 kW',
    category: 'DC Fast',
    power_rating: '240 kW DC Fast',
    price: 36000.00,
    stock_status: 'In Stock',
    description: 'High-power 240 kW commercial corridor DC fast charger built for continuous back-to-back expressway and fleet turnaround charging.',
    specs: { voltage: '150-1000V DC', efficiency: '96.2%', screen: '12.1" HD Touch', cableLength: '5.0m Dual CCS2', protocol: 'OCPP 2.0.1 / ISO 15118' },
    image: '/images/evcs-solutions/retail-mall-charging.jpg'
  },
  {
    id: 4,
    product_code: 'PROD-VIV-360',
    name: 'Vivtron HyperCharge 360 kW',
    category: 'DC Fast',
    power_rating: '360 kW DC Fast',
    price: 48500.00,
    stock_status: 'In Stock',
    description: 'Ultra-fast 360 kW split-cabinet DC charger with liquid-cooled cables and intelligent dynamic power matrix up to 500A output.',
    specs: { voltage: '200-1000V DC', efficiency: '96.5%', screen: '15.6" Sunlight Readable Touch', cableLength: '5.5m Liquid Cooled', protocol: 'OCPP 2.0.1 / ISO 15118' },
    image: '/images/evcs-hardware/hypercharge-360.jpg'
  },
  {
    id: 5,
    product_code: 'PROD-VIV-HUB-1000',
    name: 'Vivtron Commercial Charging Hub (600 kW – 1000 kW)',
    category: 'Commercial Hub',
    power_rating: '600 kW – 1000 kW Hub',
    price: 125000.00,
    stock_status: 'Built to Order',
    description: 'Turnkey 600 kW to 1000 kW multi-bay commercial charging hub with centralized power cabinet, HT transformer integration, and solar-ready canopy.',
    specs: { voltage: '11kV/33kV HT Input', efficiency: '96.8%', screen: 'Central NOC Telemetry', cableLength: '8–12 Multi-Bay CCS2', protocol: 'OCPP 2.0.1 / ISO 15118' },
    image: '/images/evcs-cover-banner.jpg'
  },
  {
    id: 6,
    product_code: 'PROD-VIV-HUB-2000',
    name: 'Vivtron Mega Charging Hub (1200 kW – 2000 kW)',
    category: 'Commercial Hub',
    power_rating: '1200 kW – 2000 kW Hub',
    price: 245000.00,
    stock_status: 'Built to Order',
    description: 'Enterprise-scale 1200 kW to 2000 kW highway & heavy-fleet mega hub featuring BESS integration, dynamic grid balancing, and multi-vehicle ultra-fast bays.',
    specs: { voltage: '33kV HT Substation', efficiency: '97.2%', screen: '24/7 Cloud NOC + Local HMI', cableLength: '16–24 Ultra-Fast Bays', protocol: 'OCPP 2.0.1 / Smart Grid API' },
    image: '/images/evcs-solutions/highway-supercharger.jpg'
  }
];

export const EVCSProducts: React.FC = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  useEffect(() => {
    api.public.getProducts()
      .then((res) => {
        if (res.success && res.data && res.data.length > 0) {
          const filteredApiProducts = res.data.filter(isVisibleProduct);
          if (filteredApiProducts.length > 0) {
            const mapped = filteredApiProducts.map(p => ({
              ...p,
              image: p.image || fallbackImageMap[p.product_code] || fallbackImageMap[p.category] || '/images/evcs-hardware/hypercharge-360.jpg'
            }));
            setProducts(mapped);
          } else {
            setProducts(defaultProducts);
          }
        } else {
          setProducts(defaultProducts);
        }
      })
      .catch((err) => {
        console.warn('Products fetch error', err);
        setProducts(defaultProducts);
      })
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', 'Commercial Hub', 'DC Fast'];

  const visibleProducts = products.filter(isVisibleProduct);

  const filteredProducts = selectedCategory === 'All'
    ? visibleProducts
    : visibleProducts.filter(p => (p.category || '').trim().toLowerCase() === selectedCategory.toLowerCase());

  useEffect(() => {
    AOS.refresh();
  }, [filteredProducts, loading]);

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col selection:bg-[#082B59] selection:text-white">
      <EVCSNavbar />

      <main className="flex-1 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10" data-aos="fade-up" data-aos-duration="800">
            <span className="text-[#082B59] text-xs font-bold uppercase tracking-wider font-mono">
              Hardware & Dispensers • In-House Manufacturing
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-[#082B59] mt-2 font-heading">
              EVCS Charging Hardware Catalog
            </h1>
          </div>

          {/* Category Filter Pills */}
          <div className={`flex flex-wrap items-center justify-center gap-2 ${selectedCategory === 'Commercial Hub' ? 'mb-6' : 'mb-12'}`} data-aos="fade-up" data-aos-delay="100" data-aos-duration="800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#082B59] text-white border-[#082B59] shadow-md shadow-[#082B59]/20'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-[#082B59]/40 hover:bg-[#F1F5F9]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {selectedCategory === 'Commercial Hub' && (
            <div
              className="max-w-3xl mx-auto mb-10 px-5 py-3.5 rounded-2xl bg-[#082B59]/5 border border-[#082B59]/20 text-center shadow-xs"
              data-aos="fade-up"
              data-aos-delay="150"
              data-aos-duration="800"
            >
              <p className="text-xs sm:text-sm font-semibold text-[#082B59]">
                <span className="text-[#35C759] font-extrabold mr-1.5">*</span>
                We are capable of customizing machines as per society needs.
              </p>
            </div>
          )}

          {/* Products Grid */}
          {loading ? (
            <div className="py-20 text-center">
              <div className="w-12 h-12 mx-auto rounded-full border-4 border-[#082B59]/20 border-t-[#082B59] animate-spin"></div>
              <p className="mt-4 text-xs text-slate-500 uppercase tracking-wider font-semibold">Loading hardware catalog...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-20 text-center bg-white rounded-3xl border border-slate-200 p-8 max-w-xl mx-auto shadow-sm">
              <div className="w-12 h-12 mx-auto rounded-full bg-slate-100 flex items-center justify-center text-slate-400 mb-3">
                <Tag className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-800">No Hardware Listed</h3>
              <p className="text-xs text-slate-500 mt-1">
                No products currently available in this category. Hardware will appear once registered in Admin Panel.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredProducts.map((prod, idx) => {
                const prodImg = prod.image || fallbackImageMap[prod.product_code] || fallbackImageMap[prod.category] || '/images/evcs-hardware/hypercharge-360.jpg';

                return (
                  <div
                    key={prod.id}
                    data-aos="fade-up"
                    data-aos-delay={((idx % 2) + 1) * 100}
                    data-aos-duration="800"
                    className="p-6 sm:p-8 rounded-3xl bg-[#F1F5F9] border border-slate-200 hover:border-[#082B59] transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-2xl hover:shadow-[#082B59]/15 hover:-translate-y-1 group"
                  >
                    <div>
                      {/* Product Hardware Studio Image */}
                      <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden mb-6 border border-slate-200/90 shadow-sm bg-white flex items-center justify-center p-3">
                        <img
                          src={prodImg}
                          alt={prod.name}
                          className="w-full h-full object-contain rounded-xl group-hover:scale-105 transition-transform duration-500"
                        />
                        
                        {/* Top Floating Badges */}
                        <div className="absolute top-3 left-3 flex items-center gap-2">
                          <span className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-md text-[#082B59] text-xs font-mono font-bold shadow-sm border border-slate-200/70">
                            {prod.product_code}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-xs">
                            {prod.stock_status}
                          </span>
                        </div>

                        {/* Bottom Floating Power Badge */}
                        <div className="absolute bottom-3 right-3 px-3 py-1 rounded-md bg-[#082B59]/90 backdrop-blur-md text-white text-xs font-mono font-bold border border-white/20 shadow-sm">
                          {prod.power_rating}
                        </div>
                      </div>

                      {/* Header & Category */}
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#35C759] font-mono">
                          {prod.category}
                        </span>
                        <span className="text-xs text-slate-500 font-semibold">Vivtron Commercial</span>
                      </div>

                      <h3 className="text-2xl font-bold text-[#082B59] font-heading group-hover:text-[#062042] transition-colors">
                        {prod.name}
                      </h3>
                      
                      <p className="text-xs sm:text-sm text-slate-600 mt-2.5 mb-6 leading-relaxed">
                        {prod.description}
                      </p>
                    </div>

                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200">
                      <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                        <ShieldCheck className="w-4 h-4 text-[#35C759]" />
                        <span>Includes 5-Year Hardware Warranty</span>
                      </div>

                      <button
                        onClick={() => navigate('/evcs/contact')}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#082B59] hover:bg-[#062042] text-white font-bold text-xs tracking-wide shadow-md shadow-[#082B59]/20 hover:shadow-lg transition flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span>Request Commercial Quote</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#35C759]" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      <EVCSFooter />
    </div>
  );
};
