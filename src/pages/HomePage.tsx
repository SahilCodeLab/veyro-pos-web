import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ShieldCheck,
  QrCode,
  Printer,
  FileSpreadsheet,
  Database,
  AlertTriangle,
  Calendar,
  ExternalLink,
  Mail,
  CheckCircle2,
  Clock,
  Sparkles,
  Maximize2,
  XCircle,
  ArrowDown,
  Store,
  LayoutGrid,
  Columns,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { LottieScannerBadge } from '../components/LottieScannerBadge';
import { ScreenshotLightbox } from '../components/ScreenshotLightbox';

gsap.registerPlugin(ScrollTrigger);

export const HomePage: React.FC = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const heroCardRef = useRef<HTMLDivElement | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'spotlight'>('grid');
  const [activeSpot, setActiveSpot] = useState<number>(0);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // 1. Top Scroll Progress Bar
      if (progressRef.current) {
        gsap.fromTo(
          progressRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: pageRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.2,
            },
          }
        );
      }

      // 2. Hero Entrance Timeline
      const heroTl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      heroTl
        .fromTo(
          '.hero-stagger',
          { y: 44, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.85, stagger: 0.1 }
        )
        .fromTo(
          '.hero-device',
          { rotateY: -10, scale: 0.94, opacity: 0 },
          { rotateY: 0, scale: 1, opacity: 1, duration: 0.9 },
          '-=0.55'
        );

      // Gentle infinite float on hero screenshot
      gsap.to('.hero-float', {
        y: -10,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // 3. Animated Stat Roll-Ups
      const statObj = { val: 0 };
      const statEl = document.querySelector('.stat-offline');
      if (statEl) {
        gsap.to(statObj, {
          val: 100,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.stats-row',
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            statEl.textContent = String(Math.round(statObj.val));
          },
        });
      }

      // 4. Comparison Cards (Mobile-friendly GPU transforms)
      const isMobile = window.innerWidth < 768;
      gsap.fromTo(
        '.compare-left',
        { x: isMobile ? 0 : -36, y: isMobile ? 24 : 0, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.7,
          force3D: true,
          ease: 'power3.out',
          scrollTrigger: { trigger: '#why-offline', start: 'top 88%', once: true },
        }
      );
      gsap.fromTo(
        '.compare-right',
        { x: isMobile ? 0 : 36, y: isMobile ? 24 : 0, opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.7,
          force3D: true,
          ease: 'power3.out',
          scrollTrigger: { trigger: '#why-offline', start: 'top 88%', once: true },
        }
      );

      // Cover Banner Reveal
      gsap.fromTo(
        '.cover-banner',
        { y: 28, scale: 0.98, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.75,
          force3D: true,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.cover-banner', start: 'top 88%', once: true },
        }
      );

      // 5. Bento Cards
      gsap.fromTo(
        '.bento-card',
        { y: 36, scale: 0.97, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: { trigger: '#features', start: 'top 88%', once: true },
        }
      );

      // 6. Screenshots Showcase
      gsap.fromTo(
        '.screenshot-card',
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power2.out',
          scrollTrigger: { trigger: '#screenshots', start: 'top 88%', once: true },
        }
      );

      if (window.innerWidth >= 1024) {
        gsap.fromTo(
          '.screenshots-track',
          { x: 20 },
          {
            x: -20,
            ease: 'none',
            scrollTrigger: {
              trigger: '#screenshots',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }

      // 7. Creator Portrait Parallax & Arch Scale
      gsap.fromTo(
        '.creator-card',
        { y: 36, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: { trigger: '#creator', start: 'top 88%', once: true },
        }
      );

      gsap.fromTo(
        '.creator-arch',
        { scale: 0.94 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '#creator',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        '.creator-portrait',
        { y: 12 },
        {
          y: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: '#creator',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );

      // 8. Store Cards
      gsap.fromTo(
        '.store-card',
        { y: 32, scale: 0.97, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: { trigger: '#download-stores', start: 'top 88%', once: true },
        }
      );
    }, pageRef);

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);

    return () => {
      window.removeEventListener('load', handleLoad);
      ctx.revert();
    };
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = heroCardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(card, {
      rotateY: x * 10,
      rotateX: -y * 10,
      duration: 0.4,
      ease: 'power2.out',
      transformPerspective: 900,
    });
  };

  const handleHeroMouseLeave = () => {
    const card = heroCardRef.current;
    if (!card) return;
    gsap.to(card, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  return (
    <div ref={pageRef} className="relative bg-white text-[#0F172A]">
      {/* Top Scroll Progress Bar */}
      <div
        ref={progressRef}
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-[#FF6B00] no-print"
        style={{ transform: 'scaleX(0)' }}
      />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[86vh] flex items-center overflow-hidden border-b border-[#E2E8F0] bg-white pt-12 pb-20">
        {/* Ultra-minimal CSS dot grid + delicate warm-orange radial glow */}
        <div className="hero-dot-grid pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.06) 0%, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="hero-stagger inline-flex items-center gap-2.5 rounded-full border border-[#FF6B00]/25 bg-[#FFF4EC] px-4 py-1.5 text-xs font-semibold text-[#FF6B00]">
                <LottieScannerBadge className="h-5 w-5" />
                <span>100% Offline-First Android POS • {SITE_CONFIG.version}</span>
              </div>

              <h1 className="hero-stagger font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] text-[#0F172A] leading-[1.06]">
                Fast. Offline.{' '}
                <span className="text-[#FF6B00]">Zero-Subscription</span> Billing for Modern
                Shops.
              </h1>

              <p className="hero-stagger max-w-xl text-base sm:text-lg text-[#475569] leading-relaxed">
                Turn any Android phone into a fast retail billing counter. Scan barcodes,
                prevent overselling, and print receipts—with zero internet and zero monthly fees.
              </p>

              <div className="hero-stagger flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#features"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#FF6B00] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-lg shadow-[#FF6B00]/25 hover:bg-[#E55E00] active:scale-[0.98] transition-all"
                >
                  Explore Features
                  <ArrowDown className="h-4 w-4" />
                </a>
                <Link
                  to="/privacy-policy"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#0F172A] hover:border-[#FF6B00]/40 hover:bg-[#FFF4EC]/60 transition-all"
                >
                  <ShieldCheck className="h-5 w-5 text-[#FF6B00]" />
                  Privacy Policy
                </Link>
              </div>

              {/* Quick Stats */}
              <div className="hero-stagger stats-row grid grid-cols-3 gap-6 pt-6 max-w-md border-t border-[#E2E8F0]">
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                    <span className="stat-offline">100</span>%
                  </div>
                  <div className="text-xs text-[#475569]">Offline</div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#FF6B00]">
                    ₹0
                  </div>
                  <div className="text-xs text-[#475569]">Monthly Fees</div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
                    &lt; 2m
                  </div>
                  <div className="text-xs text-[#475569]">Setup</div>
                </div>
              </div>
            </div>

            {/* Interactive 3D Perspective Device Frame */}
            <div
              className="hero-device lg:col-span-5 flex justify-center"
              onMouseMove={handleHeroMouseMove}
              onMouseLeave={handleHeroMouseLeave}
            >
              <div ref={heroCardRef} className="hero-float relative">
                <div
                  className="absolute -inset-4 rounded-[2.2rem] blur-2xl opacity-60"
                  style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.18) 0%, transparent 70%)' }}
                />
                <div className="relative rounded-3xl border border-[#E2E8F0] bg-white p-3 shadow-2xl">
                  <img
                    src={SITE_CONFIG.assets.heroMockup}
                    alt="VEYRO POS UPI QR Checkout"
                    className="w-full max-w-[340px] rounded-2xl object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COVER SHOWCASE */}
      <section className="py-12 sm:py-16 border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="cover-banner glass-card overflow-hidden rounded-3xl p-2 sm:p-3">
            <img
              src={SITE_CONFIG.assets.cover}
              alt="VEYRO POS Feature Cover"
              loading="lazy"
              className="w-full h-auto rounded-2xl object-cover"
            />
          </div>
        </div>
      </section>

      {/* 2. WHY OFFLINE STRIP (PROBLEM vs VEYRO WAY) */}
      <section id="why-offline" className="py-20 sm:py-24 border-b border-[#E2E8F0] bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
              Why Offline-First Matters
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
              Built for Real Shops, Not Cloud Subscriptions
            </h2>
            <p className="mt-3 text-[#475569]">
              Paper registers are slow and error-prone. Cloud POS apps lock your data behind
              monthly fees and break when Wi-Fi drops.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="compare-left glass-card rounded-3xl p-7 sm:p-9 border-red-200">
              <div className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600 mb-5">
                <XCircle className="h-4 w-4" />
                The Old Way
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-[#0F172A] mb-4">
                Paper Registers &amp; Cloud-Locked POS
              </h3>
              <ul className="space-y-3 text-sm text-[#475569]">
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 mt-0.5">•</span>
                  <span>Recurring ₹500–₹2,000/month SaaS subscriptions eat into shop margins.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 mt-0.5">•</span>
                  <span>Billing freezes whenever mobile data or shop Wi-Fi disconnects.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-red-500 mt-0.5">•</span>
                  <span>Manual calculation mistakes and no automatic stock-limit protection.</span>
                </li>
              </ul>
            </div>

            <div className="compare-right glass-card rounded-3xl p-7 sm:p-9 border-[#FF6B00]/30">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FFF4EC] px-3 py-1 text-xs font-semibold text-[#FF6B00] mb-5">
                <CheckCircle2 className="h-4 w-4" />
                The VEYRO Way
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-[#0F172A] mb-4">
                100% On-Device Speed &amp; Ownership
              </h3>
              <ul className="space-y-3 text-sm text-[#0F172A]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#FF6B00] shrink-0 mt-0.5" />
                  <span>Works completely offline with instant local Hive storage—zero lag.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#FF6B00] shrink-0 mt-0.5" />
                  <span>Zero subscriptions, zero login walls, and 100% data ownership on your phone.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#FF6B00] shrink-0 mt-0.5" />
                  <span>Fast barcode billing, UPI QR checkout, and thermal/PDF receipts in seconds.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE CAPABILITIES BENTO GRID */}
      <section id="features" className="py-20 sm:py-24 border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
              Core Capabilities
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
              Everything Your Counter Needs
            </h2>
            <p className="mt-3 text-[#475569]">
              Engineered for speed, accuracy, and daily retail reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="bento-card glass-card glass-card-hover rounded-3xl p-7 lg:col-span-2 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF4EC] text-[#FF6B00]">
                    <QrCode className="h-6 w-6" />
                  </div>
                  <LottieScannerBadge className="h-8 w-8" />
                </div>
                <h3 className="font-display text-xl font-bold tracking-tight text-[#0F172A]">
                  16:9 Frosted-Glass Barcode Scanner HUD
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  Powered by on-device Google ML Kit for instant barcode recognition without
                  uploading camera frames. Includes optional vibration &amp; beep feedback.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-1 text-xs text-[#475569]">
                  On-Device ML Kit
                </span>
                <span className="rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-1 text-xs text-[#475569]">
                  Zero Camera Upload
                </span>
              </div>
            </div>

            <div className="bento-card glass-card glass-card-hover rounded-3xl p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF4EC] text-[#FF6B00] mb-4">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
                Strict Stock-Limit Blocking
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Prevents overselling at checkout when stock hits zero, paired with real-time
                Low-Stock and Out-of-Stock alerts.
              </p>
            </div>

            <div className="bento-card glass-card glass-card-hover rounded-3xl p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF4EC] text-[#FF6B00] mb-4">
                <Sparkles className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
                Cash &amp; UPI QR Checkout
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Generate instant UPI QR codes with exact bill amounts and record Cash or UPI
                payments in one tap.
              </p>
            </div>

            <div className="bento-card glass-card glass-card-hover rounded-3xl p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF4EC] text-[#FF6B00] mb-4">
                <Printer className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
                PDF &amp; Bluetooth Thermal Print
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Print branded receipts on Bluetooth thermal printers or save/share crisp PDF
                bills with your shop logo.
              </p>
            </div>

            <div className="bento-card glass-card glass-card-hover rounded-3xl p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF4EC] text-[#FF6B00] mb-4">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
                Date-Filtered Sales History
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Filter bills instantly by <strong className="text-[#0F172A]">Today</strong>,{' '}
                <strong className="text-[#0F172A]">7 Days</strong>, or{' '}
                <strong className="text-[#0F172A]">All</strong> with payment mode breakdowns.
              </p>
            </div>

            <div className="bento-card glass-card glass-card-hover rounded-3xl p-7">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFF4EC] text-[#FF6B00] mb-4">
                <FileSpreadsheet className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
                One-Tap CSV Report Export
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Export your sales ledger as a clean CSV file via your device email client
                whenever you need accounting backups.
              </p>
            </div>

            <div className="bento-card glass-card glass-card-hover rounded-3xl p-7 lg:col-span-2">
              <div className="flex items-start gap-4">
                <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FFF4EC] text-[#FF6B00]">
                  <Database className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
                    100% Local Offline Storage (Hive)
                  </h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    Every product, stock count, and invoice lives strictly on your device. No
                    developer-owned cloud servers, no forced sign-ups, and full privacy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE APP SCREENSHOTS SHOWCASE */}
      <section id="screenshots" className="py-20 sm:py-24 border-b border-[#E2E8F0] bg-[#F8FAFC] overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
                Inside VEYRO POS
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
                App Screenshots
              </h2>
            </div>

            <div className="inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-white p-1 self-start">
              <button
                onClick={() => setViewMode('grid')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-[#FF6B00] text-white'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Grid
              </button>
              <button
                onClick={() => setViewMode('spotlight')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  viewMode === 'spotlight'
                    ? 'bg-[#FF6B00] text-white'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <Columns className="h-3.5 w-3.5" />
                Spotlight
              </button>
            </div>
          </div>

          {viewMode === 'grid' ? (
            <div className="screenshots-track grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {SITE_CONFIG.screenshots.map((shot, idx) => (
                <button
                  key={shot.id}
                  onClick={() => setLightboxIdx(idx)}
                  className="screenshot-card glass-card glass-card-hover group rounded-3xl p-4 text-left focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                >
                  <div className="relative overflow-hidden rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <img
                      src={shot.src}
                      alt={shot.title}
                      loading="lazy"
                      className="w-full h-72 object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    <div className="absolute right-3 top-3 rounded-full bg-[#0F172A]/75 p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                      <Maximize2 className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="mt-4 px-1">
                    <span className="inline-block rounded-full bg-[#FFF4EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#FF6B00]">
                      {shot.tag}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold tracking-tight text-[#0F172A]">
                      {shot.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#475569] leading-relaxed">{shot.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 flex flex-col gap-2">
                  {SITE_CONFIG.screenshots.map((shot, idx) => (
                    <button
                      key={shot.id}
                      onClick={() => setActiveSpot(idx)}
                      className={`rounded-2xl p-4 text-left transition-all border ${
                        activeSpot === idx
                          ? 'bg-[#FFF4EC] border-[#FF6B00]/40'
                          : 'bg-white border-[#E2E8F0] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <span className="text-[11px] font-semibold text-[#FF6B00]">{shot.tag}</span>
                      <div className="font-display text-base font-bold text-[#0F172A]">
                        {shot.title}
                      </div>
                      <div className="text-xs text-[#475569] mt-0.5">{shot.caption}</div>
                    </button>
                  ))}
                </div>
                <div className="lg:col-span-7 flex justify-center">
                  <button
                    onClick={() => setLightboxIdx(activeSpot)}
                    className="group relative rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 shadow-xl"
                  >
                    <img
                      src={SITE_CONFIG.screenshots[activeSpot].src}
                      alt={SITE_CONFIG.screenshots[activeSpot].title}
                      className="max-h-[520px] w-auto rounded-2xl object-contain"
                    />
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF6B00]">
                      <Maximize2 className="h-3.5 w-3.5" />
                      Click to expand
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. SPOTLIGHT CREATOR SECTION — SAHIL RAZA */}
      <section id="creator" className="py-20 sm:py-24 border-b border-[#E2E8F0] bg-white overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="creator-card glass-card rounded-3xl p-8 sm:p-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
              {/* Architectural Light Pedestal with Cutout Portrait */}
              <div className="md:col-span-5 flex justify-center">
                <div className="relative flex items-end justify-center w-72 h-80">
                  <div
                    className="creator-arch absolute inset-x-3 bottom-0 top-6 rounded-t-full rounded-b-3xl border border-[#FF6B00]/15"
                    style={{
                      background: 'linear-gradient(180deg, #FFF4EC 0%, #F8FAFC 100%)',
                    }}
                  />
                  <img
                    src={SITE_CONFIG.assets.creatorPortrait}
                    alt={SITE_CONFIG.studio.role}
                    loading="lazy"
                    className="creator-portrait relative z-10 h-76 w-auto object-contain"
                  />
                </div>
              </div>

              <div className="md:col-span-7 space-y-5">
                <span className="inline-block rounded-full bg-[#FFF4EC] px-3.5 py-1 text-xs font-semibold text-[#FF6B00]">
                  {SITE_CONFIG.studio.role}
                </span>

                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
                  Built Independently for Real Shopkeepers
                </h2>

                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  {SITE_CONFIG.studio.name} is a solo MSME / Udyam-registered software studio in{' '}
                  {SITE_CONFIG.studio.location}. VEYRO POS was crafted from the ground up so
                  local retailers can bill faster, track stock accurately, and own 100% of their
                  data—without paying recurring cloud subscriptions.
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  <span className="rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-1 text-xs font-medium text-[#0F172A]">
                    Offline-First
                  </span>
                  <span className="rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-1 text-xs font-medium text-[#0F172A]">
                    Zero Fees
                  </span>
                  <span className="rounded-full bg-[#F8FAFC] border border-[#E2E8F0] px-3 py-1 text-xs font-medium text-[#0F172A]">
                    Data Ownership
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={SITE_CONFIG.studio.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E293B] transition-colors"
                  >
                    <ExternalLink className="h-4 w-4 text-[#FF6B00]" />
                    sahilcodelab.vercel.app
                  </a>
                  <a
                    href={`mailto:${SITE_CONFIG.studio.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-2.5 text-sm font-semibold text-[#0F172A] hover:border-[#FF6B00]/40 transition-colors"
                  >
                    <Mail className="h-4 w-4 text-[#FF6B00]" />
                    {SITE_CONFIG.studio.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. STORE ROLLOUT SECTION */}
      <section id="download-stores" className="py-20 sm:py-24 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#FF6B00]">
              Store Availability
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0F172A]">
              App Store Rollout
            </h2>
            <p className="mt-3 text-[#475569]">
              <code className="text-[#0F172A] font-semibold">{SITE_CONFIG.packageId}</code> •{' '}
              {SITE_CONFIG.version}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SITE_CONFIG.stores.map((store) => {
              const isAvailable = store.status === 'Available';
              return (
                <div
                  key={store.id}
                  className="store-card glass-card glass-card-hover rounded-3xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#475569]">
                        <Store className="h-3.5 w-3.5 text-[#FF6B00]" />
                        {store.badgeText}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          isAvailable
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {isAvailable ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <Clock className="h-3 w-3" />
                        )}
                        {store.status}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#0F172A]">
                      {store.name}
                    </h3>
                    <p className="mt-2 text-xs text-[#475569] leading-relaxed">
                      {store.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ScreenshotLightbox
        items={SITE_CONFIG.screenshots}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(i) => setLightboxIdx(i)}
      />
    </div>
  );
};
