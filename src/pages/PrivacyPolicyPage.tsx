import React from 'react';
import { ShieldCheck, Printer, Mail, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

const TOC_ITEMS = [
  { id: 'overview', label: '1. Offline-First Architecture' },
  { id: 'permissions', label: '2. Device Permissions & Usage' },
  { id: 'third-party', label: '3. Optional Network & Third-Party Services' },
  { id: 'retention', label: '4. Data Retention & Deletion' },
  { id: 'children', label: '5. Children’s Privacy' },
  { id: 'updates', label: '6. Policy Updates & Contact' },
];

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="bg-white text-[#0F172A]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E2E8F0] pb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF3EB] px-3 py-1 text-xs font-semibold text-[#FF6B00] mb-3 no-print">
              <ShieldCheck className="h-4 w-4" />
              Store-Compliant Privacy Policy
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0F172A]">
              Privacy Policy — {SITE_CONFIG.appName}
            </h1>
            <p className="mt-2 text-sm text-[#475569]">
              Package: <code className="text-[#0F172A] font-semibold">{SITE_CONFIG.packageId}</code> •
              Effective Date: <strong className="text-[#0F172A]">{SITE_CONFIG.effectiveDate}</strong>
            </p>
          </div>

          <button
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:border-[#FF6B00]/40 transition-colors self-start"
          >
            <Printer className="h-4 w-4 text-[#FF6B00]" />
            Print Policy
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Sticky Table of Contents */}
          <aside className="lg:col-span-4 no-print">
            <div className="sticky top-24 glass-card rounded-2xl p-5">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#0F172A] mb-4">
                Table of Contents
              </h2>
              <nav className="space-y-1.5">
                {TOC_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="block rounded-lg px-3 py-2 text-sm text-[#475569] hover:bg-[#FFF3EB] hover:text-[#FF6B00] transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>
          </aside>

          {/* Policy Content */}
          <article className="lg:col-span-8 space-y-6 text-sm sm:text-base leading-relaxed text-[#475569]">
            <section id="overview" className="glass-card rounded-2xl p-6 sm:p-8 scroll-mt-24">
              <h2 className="font-display text-xl font-bold text-[#0F172A] mb-3">
                1. Offline-First Architecture &amp; Data Ownership
              </h2>
              <p>
                <strong className="text-[#0F172A]">{SITE_CONFIG.appName}</strong>{' '}
                (package <code className="text-[#0F172A] font-semibold">{SITE_CONFIG.packageId}</code>),
                developed by <strong className="text-[#0F172A]">{SITE_CONFIG.studio.name}</strong>,
                is built on a strict offline-first architecture. All shop profiles, product catalogs,
                inventory counts, customer bills, and sales history are stored{' '}
                <strong className="text-[#0F172A]">strictly locally on your device</strong>{' '}
                using on-device storage (Hive).
              </p>
              <p className="mt-3">
                We do not require user accounts, logins, or cloud registration, and we do not operate
                developer-owned cloud servers to collect, sync, or store your business data.
              </p>
            </section>

            <section id="permissions" className="glass-card rounded-2xl p-6 sm:p-8 scroll-mt-24">
              <h2 className="font-display text-xl font-bold text-[#0F172A] mb-4">
                2. Device Permissions &amp; Why We Use Them
              </h2>
              <ul className="space-y-4">
                <li>
                  <strong className="text-[#0F172A]">Camera:</strong> Used
                  exclusively for on-device barcode scanning during billing and inventory entry.
                  Camera frames are processed locally in real time and are never recorded, saved, or
                  uploaded.
                </li>
                <li>
                  <strong className="text-[#0F172A]">
                    Bluetooth / Nearby Devices:
                  </strong>{' '}
                  Used only when you choose to connect and print receipts on a compatible Bluetooth
                  thermal printer.
                </li>
                <li>
                  <strong className="text-[#0F172A]">Storage / Files:</strong>{' '}
                  Used to save generated PDF receipts and CSV sales reports locally on your device
                  when you export or share them.
                </li>
                <li>
                  <strong className="text-[#0F172A]">Vibration:</strong> Used
                  for optional tactile feedback when a barcode is scanned.
                </li>
              </ul>
            </section>

            <section id="third-party" className="glass-card rounded-2xl p-6 sm:p-8 scroll-mt-24">
              <h2 className="font-display text-xl font-bold text-[#0F172A] mb-4">
                3. Optional Network &amp; Third-Party Interactions
              </h2>
              <ul className="space-y-4">
                <li>
                  <strong className="text-[#0F172A]">
                    Open Food Facts API:
                  </strong>{' '}
                  Only triggered when you manually choose to look up a product barcode online to
                  auto-fill product details. No personal or shop data is sent.
                </li>
                <li>
                  <strong className="text-[#0F172A]">
                    Device Email Client:
                  </strong>{' '}
                  Only triggered when you tap to export a CSV sales report or email a receipt,
                  handing off the file to your device’s chosen email app.
                </li>
                <li>
                  <strong className="text-[#0F172A]">Google ML Kit:</strong>{' '}
                  Used for fast, on-device barcode recognition without transmitting camera images to
                  external servers.
                </li>
              </ul>
            </section>

            <section id="retention" className="glass-card rounded-2xl p-6 sm:p-8 scroll-mt-24">
              <h2 className="font-display text-xl font-bold text-[#0F172A] mb-3">
                4. Data Retention &amp; Deletion
              </h2>
              <p>
                Because all data resides locally on your device, you have complete control over
                retention and deletion. You can delete individual products or records inside the app,
                clear the app’s storage in Android Settings, or uninstall{' '}
                <strong className="text-[#0F172A]">{SITE_CONFIG.appName}</strong>{' '}
                at any time to permanently remove all local data.
              </p>
            </section>

            <section id="children" className="glass-card rounded-2xl p-6 sm:p-8 scroll-mt-24">
              <h2 className="font-display text-xl font-bold text-[#0F172A] mb-3">
                5. Children’s Privacy
              </h2>
              <p>
                {SITE_CONFIG.appName} is a retail point-of-sale utility intended for shopkeepers and
                business owners. It is not directed at children under the age of 13, and we do not
                knowingly collect any personal information from children.
              </p>
            </section>

            <section id="updates" className="glass-card rounded-2xl p-6 sm:p-8 scroll-mt-24">
              <h2 className="font-display text-xl font-bold text-[#0F172A] mb-3">
                6. Policy Updates &amp; Contact
              </h2>
              <p>
                We may update this Privacy Policy from time to time to reflect app improvements or
                store compliance requirements. Any updates will be posted on this page with an
                updated effective date.
              </p>
              <div className="mt-5 flex flex-wrap gap-4 no-print">
                <a
                  href={`mailto:${SITE_CONFIG.studio.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FF6B00] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#E55E00] transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  {SITE_CONFIG.studio.email}
                </a>
                <a
                  href={SITE_CONFIG.studio.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-[#0F172A] hover:border-[#FF6B00]/40 transition-colors"
                >
                  <ExternalLink className="h-4 w-4 text-[#FF6B00]" />
                  {SITE_CONFIG.studio.website}
                </a>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
};
