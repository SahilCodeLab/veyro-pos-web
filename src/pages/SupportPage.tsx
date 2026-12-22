import React, { useState } from 'react';
import { ChevronDown, Mail, ExternalLink, HelpCircle, BookOpen } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const FAQS = [
  {
    q: 'Does VEYRO POS require an internet connection to bill customers?',
    a: 'No. VEYRO POS is 100% offline-first. All products, stock levels, and sales are stored locally on your Android device using Hive storage.',
  },
  {
    q: 'Are there any monthly or per-bill subscription fees?',
    a: 'No. VEYRO POS has zero subscriptions and zero hidden fees.',
  },
  {
    q: 'How do I connect a Bluetooth thermal printer?',
    a: 'Pair your thermal printer in Android Bluetooth settings first, then open VEYRO POS → Settings → Thermal Printer and tap Refresh.',
  },
  {
    q: 'How do I export my sales history?',
    a: 'Go to the Sales History screen, filter by Today, 7 Days, or All, and tap the CSV button to export and send your report via your device email client.',
  },
  {
    q: 'What happens if I uninstall the app?',
    a: 'Because all data is stored locally on your device with no cloud server, uninstalling or clearing app data will permanently delete your local inventory and sales records. Export CSV reports regularly for backup.',
  },
];

export const SupportPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="bg-white text-[#0F172A]">
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF3EB] px-3 py-1 text-xs font-semibold text-[#FF6B00] mb-3">
            <HelpCircle className="h-4 w-4" />
            Support &amp; App Guide
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
            How Can We Help?
          </h1>
          <p className="mt-2 text-[#475569]">
            Quick setup tips, frequently asked questions, and direct developer support for{' '}
            {SITE_CONFIG.appName} ({SITE_CONFIG.version}).
          </p>
        </div>

        {/* Quick Start Guide */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 mb-10">
          <div className="flex items-center gap-2.5 mb-5">
            <BookOpen className="h-5 w-5 text-[#FF6B00]" />
            <h2 className="font-display text-xl font-bold text-[#0F172A]">
              2-Minute Quick Start Guide
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 text-sm">
            <div className="rounded-xl bg-[#F8FAFC] p-4 border border-[#E2E8F0]">
              <span className="text-xs font-bold text-[#FF6B00]">STEP 1</span>
              <h3 className="mt-1 font-semibold text-[#0F172A]">Set Shop Profile</h3>
              <p className="mt-1 text-xs text-[#475569]">
                Add your shop name, phone number, UPI ID, and logo so every receipt looks branded.
              </p>
            </div>
            <div className="rounded-xl bg-[#F8FAFC] p-4 border border-[#E2E8F0]">
              <span className="text-xs font-bold text-[#FF6B00]">STEP 2</span>
              <h3 className="mt-1 font-semibold text-[#0F172A]">Add Products &amp; Stock</h3>
              <p className="mt-1 text-xs text-[#475569]">
                Scan barcodes or add items manually with price and stock quantity.
              </p>
            </div>
            <div className="rounded-xl bg-[#F8FAFC] p-4 border border-[#E2E8F0]">
              <span className="text-xs font-bold text-[#FF6B00]">STEP 3</span>
              <h3 className="mt-1 font-semibold text-[#0F172A]">Scan, Pay &amp; Print</h3>
              <p className="mt-1 text-xs text-[#475569]">
                Accept Cash or UPI QR, then print via Bluetooth thermal printer or share PDF.
              </p>
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3 mb-12">
          <h2 className="font-display text-xl font-bold text-[#0F172A] mb-4">
            Frequently Asked Questions
          </h2>
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.q} className="glass-card rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-6 py-4 text-left"
                >
                  <span className="font-medium text-[#0F172A] text-sm sm:text-base">{faq.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#FF6B00] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-[#475569] leading-relaxed border-t border-[#E2E8F0] pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct Contact */}
        <div className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-xl font-bold text-[#0F172A]">Still need help?</h2>
            <p className="mt-1 text-sm text-[#475569]">
              Reach out directly to {SITE_CONFIG.studio.creator} at {SITE_CONFIG.studio.name}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${SITE_CONFIG.studio.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B00] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#E55E00] transition-colors"
            >
              <Mail className="h-4 w-4" />
              Email Support
            </a>
            <a
              href={SITE_CONFIG.studio.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:border-[#FF6B00]/40 transition-colors"
            >
              <ExternalLink className="h-4 w-4 text-[#FF6B00]" />
              Studio Website
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
