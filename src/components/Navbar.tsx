import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Smartphone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const SECTION_LINKS = [
  { id: 'features', label: 'Features', hash: '#features' },
  { id: 'screenshots', label: 'Screenshots', hash: '#screenshots' },
  { id: 'why-offline', label: 'Why Offline', hash: '#why-offline' },
  { id: 'creator', label: 'Creator', hash: '#creator' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = '';
      for (const sec of SECTION_LINKS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= scrollY) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleSectionClick = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/' + hash);
      return;
    }
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#E2E8F0] bg-white/80 backdrop-blur-xl no-print">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 group">
          <img
            src={SITE_CONFIG.assets.appIcon}
            alt="VEYRO POS Icon"
            className="h-9 w-9 rounded-xl object-contain bg-[#F8FAFC] p-1 border border-[#E2E8F0] group-hover:border-[#FF6B00]/50 transition-colors"
          />
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
              VEYRO <span className="text-[#FF6B00]">POS</span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-widest text-[#475569]">
              by SahilCodeLab
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]">
          {SECTION_LINKS.map((item) => {
            const isActive = location.pathname === '/' && activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSectionClick(item.hash)}
                className={`relative py-1 transition-colors ${
                  isActive ? 'text-[#0F172A] font-semibold' : 'hover:text-[#0F172A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#FF6B00]" />
                )}
              </button>
            );
          })}
          <Link
            to="/privacy-policy"
            className={`relative py-1 transition-colors ${
              location.pathname === '/privacy-policy'
                ? 'text-[#FF6B00] font-semibold'
                : 'hover:text-[#0F172A]'
            }`}
          >
            Privacy Policy
          </Link>
          <Link
            to="/support"
            className={`relative py-1 transition-colors ${
              location.pathname === '/support'
                ? 'text-[#FF6B00] font-semibold'
                : 'hover:text-[#0F172A]'
            }`}
          >
            Support
          </Link>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => handleSectionClick('#screenshots')}
            className="inline-flex items-center gap-2 rounded-full bg-[#FF6B00] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#FF6B00]/20 hover:bg-[#E55E00] active:scale-[0.98] transition-all"
          >
            <Smartphone className="h-4 w-4" />
            View Screenshots
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden rounded-lg p-2 text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2E8F0] bg-white px-4 py-4 space-y-2">
          {SECTION_LINKS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleSectionClick(item.hash)}
              className="block w-full text-left py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A]"
            >
              {item.label}
            </button>
          ))}
          <Link
            to="/privacy-policy"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A]"
          >
            Privacy Policy
          </Link>
          <Link
            to="/support"
            onClick={() => setMobileOpen(false)}
            className="block py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A]"
          >
            Support
          </Link>
          <button
            onClick={() => handleSectionClick('#screenshots')}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#FF6B00] px-4 py-2.5 text-sm font-semibold text-white"
          >
            <Smartphone className="h-4 w-4" />
            View Screenshots
          </button>
        </div>
      )}
    </header>
  );
};
