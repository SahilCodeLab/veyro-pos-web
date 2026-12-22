import creatorCutout from '../assets/sahilcodelab-cutout.png';

export interface StoreListing {
  id: string;
  name: string;
  status: 'Available' | 'Coming Soon';
  url: string;
  description: string;
  badgeText: string;
}

export interface ScreenshotItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  tag: string;
}

export const SITE_CONFIG = {
  appName: 'VEYRO POS',
  tagline: 'Fast. Offline. Zero-Subscription Billing for Modern Shops.',
  packageId: 'com.sahilcodelab.veyropos',
  version: 'v1.0.0',
  effectiveDate: 'December 22, 2026',
  copyright: '© 2026 SahilCodeLab',
  studio: {
    name: 'SahilCodeLab',
    creator: 'Sahil Raza',
    role: 'Sahil Raza • SahilCodeLab',
    subtitle: 'Solo MSME / Udyam-registered software studio in India',
    website: 'https://sahilcodelab.vercel.app',
    email: 'contact.sahilraza@gmail.com',
    location: 'India',
  },
  assets: {
    appIcon: '/assets/file_00000000234c821197c0163a9c1f639c.png',
    creatorPortrait: creatorCutout,
    heroMockup: '/assets/1_20261221_171522_0000.png',
    cover: '/assets/cover.png',
    promoRetail: '/assets/file_000000009c4082108117095db3bfe0a2.png',
    promoDukaan: '/assets/1797922343522.png',
  },
  stores: [
    {
      id: 'uptodown',
      name: 'Uptodown',
      status: 'Available',
      url: 'https://veyro-pos.en.uptodown.com/android',
      description: 'Verified Android distribution with fast global mirrors.',
      badgeText: 'Storefront',
    },
    {
      id: 'vivo',
      name: 'Vivo V-Appstore',
      status: 'Available',
      url: '#vivo-v-appstore',
      description: 'Official storefront listing for Vivo & iQOO Android devices.',
      badgeText: 'Storefront',
    },
    {
      id: 'palm',
      name: 'Palm Store',
      status: 'Coming Soon',
      url: '#palm-store',
      description: 'Rolling out to Tecno, Infinix, and itel devices via Palm Store.',
      badgeText: 'Rollout',
    },
    {
      id: 'playstore',
      name: 'Google Play',
      status: 'Coming Soon',
      url: '#google-play',
      description: 'Final review in progress for the Google Play Store release.',
      badgeText: 'In Review',
    },
  ] as StoreListing[],
  screenshots: [
    {
      id: 'upi-checkout',
      src: '/assets/1_20261221_171522_0000.png',
      title: 'Scan. Pay. Done.',
      caption: 'Instant UPI QR code generation & Cash/UPI checkout with zero lag.',
      tag: 'Checkout & UPI',
    },
    {
      id: 'one-tap-receipt',
      src: '/assets/2_20261221_171522_0001.png',
      title: 'Receipt. In One Tap.',
      caption: 'Generate clean PDF bills, email receipts, or print via Bluetooth thermal printer.',
      tag: 'Receipts & Print',
    },
    {
      id: 'shop-profile',
      src: '/assets/3_20261221_171522_0002.png',
      title: 'Your Shop. Your Brand.',
      caption: 'Customize shop name, phone number, and logo on every thermal & PDF receipt.',
      tag: 'Shop Identity',
    },
    {
      id: 'inventory-control',
      src: '/assets/4_20261221_171522_0003.png',
      title: 'Stock. Always in Control.',
      caption: 'Live stock tracking with strict stock-limit blocking and low/out-of-stock alerts.',
      tag: 'Inventory',
    },
    {
      id: 'sales-history',
      src: '/assets/5_20261221_171522_0004.png',
      title: 'Every Sale. One Place.',
      caption: 'Date-filtered transaction history (Today, 7 Days, All) & one-tap CSV export.',
      tag: 'Sales & CSV',
    },
    {
      id: 'quick-setup',
      src: '/assets/6_20261221_171522_0005.png',
      title: 'Setup in 2 Minutes.',
      caption: 'Pair Bluetooth thermal printers, toggle scanner beep, and manage shop settings.',
      tag: 'Settings',
    },
  ] as ScreenshotItem[],
};
