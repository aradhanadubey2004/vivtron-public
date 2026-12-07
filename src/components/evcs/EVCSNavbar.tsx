import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight, ChevronsRight } from 'lucide-react';
import { ThemeToggle } from '../common/ThemeToggle';

export const EVCSNavbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { label: 'Home', path: '/evcs' },
    { label: 'About Us', path: '/evcs/about' },
    { label: 'Charging Solutions', path: '/evcs/solutions' },
    { label: 'Our Products', path: '/evcs/products' },
    { label: 'Services', path: '/evcs/services' },
    { label: 'Gallery', path: '/evcs/gallery' },
    { label: 'Contact Us', path: '/evcs/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/evcs') return location.pathname === '/evcs';
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 shadow-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Left: Brand Logo Only */}
          <div className="flex items-center shrink-0">
            <Link to="/evcs" className="flex items-center group">
              <img
                src="/images/vivtron-ve-logo.png"
                alt="Vivtron EVCS Logo"
                className="w-[70px] sm:w-[82px] h-auto max-h-[58px] object-contain rounded-xl shadow-xs group-hover:scale-105 transition"
              />
            </Link>
          </div>

          {/* Center: Desktop Nav Links */}
          <div className="hidden lg:flex items-center justify-center gap-1 xl:gap-2 flex-1 px-2 xl:px-4 whitespace-nowrap">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-2.5 xl:px-3.5 py-2 text-xs xl:text-sm font-semibold rounded-full transition duration-150 ${isActive(link.path)
                  ? 'text-[#082B59] dark:text-blue-400 bg-[#082B59]/10 dark:bg-blue-950/60 border border-[#082B59]/25 dark:border-blue-800/60 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#082B59] dark:hover:text-blue-400 hover:bg-[#082B59]/5 dark:hover:bg-slate-800/60'
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right: Theme Toggle & Join Dealership Button (Pill Buttons) */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0 whitespace-nowrap">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => navigate('/evcs/contact')}
              className="inline-flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-full transition-all duration-200 shadow-md bg-[#082B59] hover:bg-[#062247] dark:bg-blue-600 dark:hover:bg-blue-700 text-white shadow-[#082B59]/20 hover:scale-[1.03] active:scale-95 cursor-pointer group"
              title="Join Dealership"
            >
              <span>Join Dealership</span>
              <span className="w-4 h-4 rounded-full bg-[#35C759] text-white flex items-center justify-center transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-3 h-3" />
              </span>
            </button>
          </div>

          {/* Mobile hamburger & controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => navigate('/evcs/contact')}
              className="p-2 text-[#082B59] dark:text-blue-400 hover:bg-[#082B59]/10 dark:hover:bg-blue-950/50 text-xs border border-[#082B59]/25 dark:border-blue-800 rounded-full bg-[#F1F5F9] dark:bg-slate-800 cursor-pointer"
              title="Join Dealership"
            >
              <ArrowUpRight className="w-4 h-4 text-[#35C759]" />
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-[#082B59] dark:text-slate-200 hover:text-slate-900 rounded-full bg-[#F1F5F9] dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
              aria-label="Toggle Navigation Menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-3 pb-6 space-y-2 shadow-xl">
          {navLinks.map((link) => {
            const active = isActive(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between px-4 py-2.5 rounded-full text-sm font-semibold transition group ${active
                  ? 'bg-[#082B59]/10 dark:bg-blue-950/60 text-[#082B59] dark:text-blue-400 border border-[#082B59]/25 dark:border-blue-800/60'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-[#082B59]/5 dark:hover:bg-slate-800 hover:text-[#082B59] dark:hover:text-blue-400'
                  }`}
              >
                <span>{link.label}</span>
                <ChevronsRight
                  className={`w-4 h-4 transition-all duration-200 group-hover:translate-x-1 ${active
                    ? 'text-[#35C759] dark:text-blue-400'
                    : 'text-slate-400 group-hover:text-[#35C759] dark:group-hover:text-blue-400'
                    }`}
                />
              </Link>
            );
          })}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                navigate('/evcs/contact');
              }}
              className="w-full text-center py-2.5 bg-[#082B59] dark:bg-blue-600 text-white font-bold rounded-full text-sm flex items-center justify-center gap-2 shadow-md shadow-[#082B59]/20 cursor-pointer"
            >
              <span>Join Dealership</span>
              <ArrowUpRight className="w-4 h-4 text-[#35C759]" />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
