import React, { useEffect } from 'react';
import { EVCSNavbar } from '../../components/evcs/EVCSNavbar';
import { EVCSFooter } from '../../components/evcs/EVCSFooter';
import { Award, CheckCircle2, TrendingUp, MapPin } from 'lucide-react';
import AOS from 'aos';

export const EVCSAbout: React.FC = () => {
  useEffect(() => {
    AOS.refresh();
  }, []);
  const realLeadership = [
    {
      name: 'Suraj Kesarwani',
      role: 'Founder / Managing Director (Research & Development)',
      image: '/images/leadership-suraj-kesarwani.jpg',
      imagePosition: 'center 38%',
      aos: 'fade-right',
      facebook: 'https://facebook.com',
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      instagram: 'https://instagram.com',
    },
    {
      name: 'Arvind Kumar',
      role: 'Founder / Managing Director (Sales & Marketing)',
      image: '/images/evcs/2026/06/Arvind-kumar.jpg',
      imagePosition: 'center top',
      aos: 'fade-up',
      facebook: 'https://facebook.com',
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      instagram: 'https://instagram.com',
    },
    {
      name: 'Priya Kesarwani',
      role: 'CEO',
      image: '/images/leadership-priya-kesarwani.jpg',
      imagePosition: 'center top',
      aos: 'fade-up',
      facebook: 'https://facebook.com',
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      instagram: 'https://instagram.com',
    },
    {
      name: 'Ravikant Gupta',
      role: 'Additional Director (Business Development)',
      image: '/images/leadership-ravikant-gupta.jpg',
      imagePosition: 'center 15%',
      aos: 'fade-left',
      facebook: 'https://facebook.com',
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
      instagram: 'https://instagram.com',
    },
  ];

  // State C&F Partners
  const cfPartners = [
    {
      name: 'Praveen Kumar Mahto',
      role: 'Our Uttar Pradesh C&F',
      state: 'Uttar Pradesh',
      image: '/images/cf-praveen-kumar-mahto.jpg',
      imagePosition: 'center 15%',
      aos: 'fade-right',
    },
    {
      name: 'Bholesing Badalsing Girase',
      role: 'Our Maharashtra C&F',
      state: 'Maharashtra',
      image: '/images/cf-bholesing-girase.jpg',
      imagePosition: 'center 20%',
      aos: 'fade-left',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col selection:bg-[#082B59] selection:text-white">
      <EVCSNavbar />

      <main className="flex-1 py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Banner */}
          <div
            className="rounded-3xl overflow-hidden border border-slate-200 mb-14 relative bg-[#F1F5F9] shadow-md"
            data-aos="fade-down"
            data-aos-duration="900"
          >
            <div className="h-64 sm:h-80 w-full relative">
              <img
                src="/images/evcs/2026/05/Start-Charging-Smarter-Today-and-Power-Your-Journey.webp"
                alt="About Vivtron EVCS"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/40 to-transparent flex flex-col justify-end p-8 sm:p-12">
                <span className="text-white text-xs font-bold uppercase tracking-widest font-mono bg-[#082B59] px-3 py-1 rounded w-fit mb-2">
                  A Venture of Navodaya Growth Private Limited • Est. 2026
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-1 font-heading drop-shadow-md">
                  About Vivtron EVCS - Powering India’s Electric Journey
                </h1>
              </div>
            </div>
          </div>

          {/* Story & Company Overview from vivtronevcs.com */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-4" data-aos="fade-right" data-aos-duration="800">
              <span className="text-[#082B59] text-xs font-bold uppercase tracking-wider font-mono">
                Company Overview
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#082B59] font-heading">
                Smart EV Charging for Every Journey
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Vivtron EVCS is a venture of <strong>Navodaya Growth Private Limited</strong>, dedicated to delivering smart and reliable EV charging infrastructure solutions. Backed by the experience and vision of a diversified business group, we help accelerate the adoption of electric mobility through innovative, scalable, and sustainable charging solutions for homes, businesses, and public spaces.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                We design and manufacture high-efficiency DC fast chargers (40kW, 60kW, and 120kW) along with destination AC charging setups, managed centrally through our proprietary EV-CMS platform.
              </p>

              <div className="pt-4 border-t border-slate-200 space-y-2 text-xs text-slate-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#35C759]" />
                  <span>In-House indigenous manufacturing with strict quality control</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#35C759]" />
                  <span>OCPP 1.6J and 2.0.1 compliant cloud telemetry integration</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#35C759]" />
                  <span>High-uptime highway corridors, fleet hubs, and society networks</span>
                </div>
              </div>
            </div>

            {/* EVCS Image */}
            <div
              className="rounded-2xl overflow-hidden border border-slate-200 shadow-xl relative bg-[#F1F5F9]"
              data-aos="fade-left"
              data-aos-duration="800"
            >
              <img
                src="/images/evcs/2026/05/FastCharge-Express-01-1-768x512-1.webp"
                alt="Vivtron Fast Charging Station"
                className="w-full h-auto object-cover hover:scale-102 transition duration-500"
              />
            </div>
          </div>

          {/* Mission & Vision Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <div
              className="p-8 rounded-3xl bg-[#F1F5F9] border border-slate-200 hover:border-[#082B59] shadow-sm hover:shadow-lg transition"
              data-aos="fade-up"
              data-aos-delay="100"
              data-aos-duration="800"
            >
              <div className="w-12 h-12 rounded-xl bg-[#082B59]/10 text-[#082B59] flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6 text-[#35C759]" />
              </div>
              <h3 className="text-2xl font-bold text-[#082B59] mb-3 font-heading">Our Mission</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Deliver fast, smart, and sustainable EV charging solutions enhancing convenient electric mobility for every driver, fleet, and commercial host across India.
              </p>
            </div>

            <div
              className="p-8 rounded-3xl bg-[#F1F5F9] border border-slate-200 hover:border-[#082B59] shadow-sm hover:shadow-lg transition"
              data-aos="fade-up"
              data-aos-delay="200"
              data-aos-duration="800"
            >
              <div className="w-12 h-12 rounded-xl bg-[#082B59]/10 text-[#082B59] flex items-center justify-center mb-6">
                <Award className="w-6 h-6 text-[#35C759]" />
              </div>
              <h3 className="text-2xl font-bold text-[#082B59] mb-3 font-heading">Our Vision</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Build a cleaner future through innovative, reliable, and accessible EV charging infrastructure for everyone, powering the transition to zero-emission transportation.
              </p>
            </div>
          </div>

          {/* Company Leadership Section */}
          <div className="mb-20 overflow-hidden">
            <div className="text-center max-w-2xl mx-auto mb-12" data-aos="fade-up" data-aos-duration="800">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-heading tracking-tight">
                <span className="text-[#082B59]">Company </span>
                <span className="text-[#35C759]">Leadership</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 max-w-7xl mx-auto">
              {realLeadership.map((leader, idx) => (
                <div
                  key={idx}
                  data-aos={leader.aos}
                  data-aos-duration="1000"
                  data-aos-easing="ease-out-cubic"
                  className="rounded-3xl bg-white border border-slate-100 p-4 sm:p-5 text-center flex flex-col items-center shadow-md shadow-slate-200/40 hover:shadow-xl hover:shadow-[#082B59]/10 hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Photo Container */}
                  <div className="w-full h-72 sm:h-80 rounded-2xl overflow-hidden bg-slate-100">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      style={{ objectPosition: (leader as any).imagePosition || 'center top' }}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Overlapping Name & Designation Badge */}
                  <div className="-mt-7 sm:-mt-8 relative z-10 w-[88%] sm:w-[84%] min-h-[78px] sm:min-h-[86px] flex flex-col justify-center bg-[#F1F5F9] rounded-2xl py-3 px-4 shadow-sm border border-slate-200 text-center">
                    <h3 className="text-base sm:text-lg font-extrabold text-[#082B59] tracking-tight font-heading leading-tight">
                      {leader.name}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-slate-600 mt-0.5">
                      {leader.role}
                    </p>
                  </div>

                  {/* Social Media Links */}
                  <div className="flex items-center justify-center gap-2.5 mt-5 mb-2">
                    <a
                      href={leader.facebook}
                      target="_blank"
                      rel="noreferrer"
                      className="w-8 h-8 rounded-full bg-[#082B59] hover:bg-[#062042] text-white font-bold flex items-center justify-center text-xs transition shadow-xs"
                      title="Facebook"
                    >
                      f
                    </a>
                    <a
                      href={leader.twitter}
                      target="_blank"
                      rel="noreferrer"
                      className="w-8 h-8 rounded-full bg-[#082B59] hover:bg-[#062042] text-white font-bold flex items-center justify-center text-xs transition shadow-xs"
                      title="X / Twitter"
                    >
                      𝕏
                    </a>
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="w-8 h-8 rounded-full bg-[#082B59] hover:bg-[#062042] text-white font-bold flex items-center justify-center text-xs transition shadow-xs"
                      title="LinkedIn"
                    >
                      in
                    </a>
                    <a
                      href={leader.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="w-8 h-8 rounded-full bg-[#082B59] hover:bg-[#062042] text-white flex items-center justify-center transition shadow-xs"
                      title="Instagram"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* C&F Partners (Downside of Leadership, Smaller Cards) */}
            <div className="mt-14 pt-10 border-t border-slate-200/80 max-w-5xl mx-auto" data-aos="fade-up">
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#082B59]/10 text-[#082B59] text-xs font-bold uppercase tracking-wider mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#35C759] animate-pulse"></span>
                  State Distribution & Supply Network
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#082B59] font-heading tracking-tight">
                  Our <span className="text-[#35C759]">C&F Partners</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-md mx-auto">
                  Carrying & Forwarding partners spearheading regional operations, logistics, and charging infrastructure growth.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-3xl mx-auto">
                {cfPartners.map((partner, pIdx) => (
                  <div
                    key={pIdx}
                    data-aos={partner.aos}
                    data-aos-duration="900"
                    className="rounded-2xl bg-white border border-slate-200/90 p-4 shadow-sm hover:shadow-lg hover:border-[#35C759]/50 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-4 group"
                  >
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-slate-100 border-2 border-slate-200 group-hover:border-[#35C759]/40 transition-colors shadow-xs">
                      <img
                        src={partner.image}
                        alt={partner.name}
                        style={{ objectPosition: partner.imagePosition || 'center top' }}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#082B59]/10 text-[#082B59] mb-1.5">
                        <MapPin className="w-3 h-3 text-[#35C759]" />
                        {partner.state}
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-[#082B59] truncate font-heading leading-tight group-hover:text-[#35C759] transition-colors">
                        {partner.name}
                      </h4>
                      <p className="text-xs sm:text-sm font-semibold text-[#35C759] mt-0.5">
                        {partner.role}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-1">
                        C&F Partner • Regional Distribution Hub
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Real Office Location */}
          <div
            className="p-8 sm:p-10 rounded-3xl bg-[#F1F5F9] border border-slate-200 shadow-sm"
            data-aos="fade-up"
            data-aos-duration="800"
          >
            <div className="mb-6">
              <span className="text-[#082B59] text-xs font-bold uppercase tracking-wider font-mono">Our Location</span>
              <h3 className="text-2xl font-bold text-[#082B59] font-heading mt-1">
                Head Office Facility
              </h3>
            </div>

            <div className="max-w-3xl">
              <div
                className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200 shadow-xs"
                data-aos="fade-up"
                data-aos-delay="100"
                data-aos-duration="800"
              >
                <span className="font-bold text-base text-[#082B59] block mb-2">Head Office (Lucknow)</span>
                <p className="text-slate-600 leading-relaxed mb-4 text-xs sm:text-sm">
                  Chand Saray, Gosaiganj, Near Amroha Dhaba, Infront of Old Cold Storage, Lucknow, Uttar Pradesh - 226501
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-slate-800 pt-3 border-t border-slate-100">
                  <p><strong>Phone:</strong> +91 9511450719 / +91 8929933680</p>
                  <p><strong>Email:</strong> support@vivtronevcs.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <EVCSFooter />
    </div>
  );
};
