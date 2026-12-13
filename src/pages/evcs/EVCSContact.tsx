import React, { useState, useEffect } from 'react';
import { EVCSNavbar } from '../../components/evcs/EVCSNavbar';
import { EVCSFooter } from '../../components/evcs/EVCSFooter';
import { api } from '../../services/api';
import { MapPin, Phone, Mail, CheckCircle2, AlertCircle, ExternalLink, Navigation } from 'lucide-react';
import AOS from 'aos';

export const EVCSContact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    AOS.refresh();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setSuccessMsg('');

    try {
      const res = await api.public.submitInquiry({
        type: 'EVCS_CONTACT',
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message || 'Inquiry from EVCS Contact Form',
      });

      if (res.success) {
        setSuccessMsg(res.message || 'Thank you! Your message has been received. Our team will contact you shortly.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: '',
        });
      }
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to submit inquiry. Please try again or call our helpline.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col selection:bg-[#458B00] selection:text-white">
      <EVCSNavbar />

      <main className="flex-1 py-10 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Main Contact Section Card */}
          <div
            data-aos="fade-up"
            data-aos-duration="700"
            className="bg-[#f4faee] border border-[#e1ebd7] rounded-[32px] p-6 sm:p-10 lg:p-12 shadow-sm"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Column: Visual Banner + Office Details + Contact Cards */}
              <div className="lg:col-span-5 space-y-4">
                {/* Visual Banner with Afro Woman pointing right */}
                <div className="relative bg-[#458B00] rounded-2xl overflow-visible pt-12 px-4 flex items-end justify-center min-h-[260px] sm:min-h-[280px] shadow-sm">
                  <img
                    src="/images/evcs/2026/05/AIEnhancer_studio-shot-of-optimistic-afro.webp"
                    alt="Vivtron EVCS Support Specialist"
                    className="w-auto h-[290px] sm:h-[320px] object-contain -mt-20 sm:-mt-24 pointer-events-none select-none z-10 drop-shadow-md"
                  />
                </div>

                {/* Office Addresses Card */}
                <div className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-100/90">
                  {/* Head office */}
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#458B00] flex items-center justify-center text-white shrink-0 mt-0.5 shadow-sm">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-[#1a0f07]">Head office</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        Chand Saray, Gosaiganj, Near Amroha Dhaba, Infront of Old Cold Storage, Lucknow, U.P. – 226501
                      </p>
                    </div>
                  </div>
                </div>

                {/* Phone & Email Cards Side by Side */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Phone Number */}
                  <div className="bg-white rounded-2xl p-4 sm:p-5 text-center shadow-sm border border-slate-100/90 flex flex-col items-center justify-center">
                    <div className="w-11 h-11 rounded-full bg-[#458B00] flex items-center justify-center text-white mb-2.5 shadow-sm">
                      <Phone className="w-5 h-5" />
                    </div>
                    <h5 className="font-bold text-sm text-[#1a0f07] mb-1">Phone number</h5>
                    <div className="text-xs text-slate-700 font-semibold space-x-1">
                      <a href="tel:09511450719" className="hover:text-[#458B00] transition">09511450719</a>
                      <span>/</span>
                      <a href="tel:09305734389" className="hover:text-[#458B00] transition">09305734389</a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="bg-white rounded-2xl p-4 sm:p-5 text-center shadow-sm border border-slate-100/90 flex flex-col items-center justify-center">
                    <div className="w-11 h-11 rounded-full bg-[#458B00] flex items-center justify-center text-white mb-2.5 shadow-sm">
                      <Mail className="w-5 h-5" />
                    </div>
                    <h5 className="font-bold text-sm text-[#1a0f07] mb-1">Email</h5>
                    <a
                      href="mailto:support@vivtronevcs.com"
                      className="text-xs text-slate-700 font-semibold hover:text-[#458B00] transition truncate max-w-full"
                    >
                      support@vivtronevcs.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: "Get in touch" Form */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2a1708] tracking-tight font-heading mb-3">
                  Get in touch
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6 font-normal">
                  Get in touch for reliable EV charging solutions, expert support, smart infrastructure services, and seamless electric mobility assistance tailored professionally.
                </p>

                {successMsg && (
                  <div className="mb-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{successMsg}</span>
                  </div>
                )}

                {errorMsg && (
                  <div className="mb-4 p-3.5 rounded-xl bg-red-50 border border-red-300 text-red-800 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Name"
                      className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-800 text-xs placeholder:text-slate-400 focus:outline-none focus:border-[#458B00] focus:ring-1 focus:ring-[#458B00] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Email"
                      className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-800 text-xs placeholder:text-slate-400 focus:outline-none focus:border-[#458B00] focus:ring-1 focus:ring-[#458B00] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Phone Number"
                      className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-800 text-xs placeholder:text-slate-400 focus:outline-none focus:border-[#458B00] focus:ring-1 focus:ring-[#458B00] transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Message"
                      className="w-full px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-800 text-xs placeholder:text-slate-400 focus:outline-none focus:border-[#458B00] focus:ring-1 focus:ring-[#458B00] transition resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 rounded-lg bg-[#458B00] hover:bg-[#3d7a00] text-white font-bold text-sm tracking-wide shadow-md transition-all hover:shadow-lg disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {loading ? <span>Submitting...</span> : <span>Submit</span>}
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Integrated Google Map Section matching Image 2 */}
          <div
            data-aos="fade-up"
            data-aos-duration="800"
            className="space-y-3"
          >
            <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 shadow-md h-[420px] sm:h-[480px]">
              <iframe
                title="Vivtron Location Map - Chand Saray, Gosaiganj"
                src="https://maps.google.com/maps?q=VIVTRON%2C+Chand+Saray%2C+Gosaiganj%2C+Uttar+Pradesh+226501&t=m&z=15&output=embed&iwloc=near"
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Interactive Floating Location Badge matching Image 2 top-left */}
              <div className="absolute top-4 left-4 z-10 bg-white/95 backdrop-blur-xs rounded-xl p-4 shadow-lg border border-slate-200/90 max-w-[280px] pointer-events-auto">
                <h4 className="font-bold text-sm text-slate-900 leading-tight">VIVTRON</h4>
                <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                  Chand Saray, Gosaiganj, Uttar Pradesh 226501
                </p>
                <div className="flex items-center gap-1.5 mt-2 text-xs">
                  <span className="font-bold text-slate-800">5.0</span>
                  <div className="flex text-amber-400 text-xs">★★★★★</div>
                  <span className="text-slate-500 text-[11px]">(7)</span>
                </div>
                <div className="flex items-center gap-2 mt-3 pt-2.5 border-t border-slate-100">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=VIVTRON+Chand+Saray+Gosaiganj+Uttar+Pradesh+226501"
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-[#1a73e8] hover:bg-[#1557b0] text-white text-[11px] font-bold flex items-center gap-1 shadow-sm transition"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>Open in Maps</span>
                  </a>
                  <a
                    href="https://www.google.com/maps/dir/?api=1&destination=VIVTRON+Chand+Saray+Gosaiganj+Uttar+Pradesh+226501"
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-[11px] transition flex items-center justify-center"
                    title="Get Directions"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#1a73e8]" />
                  </a>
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
