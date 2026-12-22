import React from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-12 no-print">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="flex items-center gap-3.5">
            <img
              src={SITE_CONFIG.assets.appIcon}
              alt="VEYRO POS"
              className="h-11 w-11 rounded-xl bg-white p-1.5 border border-[#E2E8F0]"
              loading="lazy"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-bold text-[#0F172A]">
                  VEYRO <span className="text-[#FF6B00]">POS</span>
                </span>
                <span className="rounded-full bg-[#FFF3EB] px-2 py-0.5 text-[11px] font-semibold text-[#FF6B00]">
                  {SITE_CONFIG.version}
                </span>
              </div>
              <p className="text-xs text-[#475569] mt-0.5 font-mono">
                {SITE_CONFIG.packageId}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#475569]">
            <Link to="/" className="hover:text-[#0F172A] transition-colors">
              Home
            </Link>
            <Link to="/privacy-policy" className="hover:text-[#0F172A] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/support" className="hover:text-[#0F172A] transition-colors">
              Support &amp; FAQ
            </Link>
            <a
              href={SITE_CONFIG.studio.website}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0F172A] transition-colors"
            >
              SahilCodeLab
            </a>
            <a
              href={`mailto:${SITE_CONFIG.studio.email}`}
              className="hover:text-[#0F172A] transition-colors"
            >
              Contact
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-[#E2E8F0] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#475569]">
          <p>{SITE_CONFIG.copyright}. All rights reserved.</p>
          <p>Offline-First Retail Billing • Built independently in {SITE_CONFIG.studio.location}</p>
        </div>
      </div>
    </footer>
  );
};
