<div align="center">
  <img src="public/assets/file_00000000234c821197c0163a9c1f639c.png" alt="VEYRO POS App Icon" width="88" />

  <h1>VEYRO POS — Official Website &amp; Privacy Policy</h1>

  <p><em>Fast. Offline. Zero-Subscription Billing for Modern Shops.</em></p>

  <p>
    <img src="https://img.shields.io/badge/React-18+-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-5.6-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-6.0-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/GSAP-ScrollTrigger-88CE02?style=flat-square&logo=greensock&logoColor=black" alt="GSAP" />
    <img src="https://img.shields.io/badge/Offline--First-100%25-FF6B00?style=flat-square" alt="Offline-First" />
    <img src="https://img.shields.io/badge/License-Proprietary-0F172A?style=flat-square" alt="License" />
  </p>

  <p>
    <a href="#key-features">Features</a> ·
    <a href="#app-screenshots">Screenshots</a> ·
    <a href="#website-routes--tech-stack">Privacy Policy</a> ·
    <a href="#website-routes--tech-stack">Support</a> ·
    <a href="#creator">Creator</a>
  </p>
</div>

---

## About VEYRO POS

**VEYRO POS** (`com.sahilcodelab.veyropos`, `v1.0.0`) is an offline-first Android point-of-sale application built by **SahilCodeLab**.

Small shops and retailers should not have to pay recurring monthly SaaS fees or lose billing access whenever Wi-Fi drops. VEYRO POS stores all products, stock levels, and invoices **100% locally on the device** using Hive storage—giving shopkeepers instant speed, zero internet dependency, and complete ownership of their business data.

---

## Key Features

| Feature | Description |
| :--- | :--- |
| **16:9 Barcode Scanner HUD** | Fast on-device barcode recognition powered by Google ML Kit—zero camera frames uploaded. |
| **Strict Stock-Limit Blocking** | Prevents overselling at checkout when stock hits zero, with real-time Low-Stock & Out-of-Stock alerts. |
| **Cash & UPI QR Checkout** | Generate instant UPI QR codes with exact bill amounts and record Cash or UPI payments in one tap. |
| **PDF & Bluetooth Thermal Print** | Print branded receipts on Bluetooth thermal printers or share crisp PDF bills with your shop logo. |
| **Date-Filtered Sales History** | Filter transactions by **Today**, **7 Days**, or **All**, plus one-tap CSV report export via email. |
| **100% Local Offline Storage** | Powered by on-device Hive storage—no developer-owned cloud servers and zero monthly subscriptions. |

---

## App Screenshots

<table>
  <tr>
    <td align="center" width="33%">
      <img src="public/assets/1_20261221_171522_0000.png" alt="Scan. Pay. Done." width="100%" />
      <br />
      <strong>Scan. Pay. Done.</strong>
      <br />
      <sub>Instant UPI QR &amp; Cash checkout</sub>
    </td>
    <td align="center" width="33%">
      <img src="public/assets/2_20261221_171522_0001.png" alt="Receipt. In One Tap." width="100%" />
      <br />
      <strong>Receipt. In One Tap.</strong>
      <br />
      <sub>PDF bills &amp; thermal printing</sub>
    </td>
    <td align="center" width="33%">
      <img src="public/assets/3_20261221_171522_0002.png" alt="Your Shop. Your Brand." width="100%" />
      <br />
      <strong>Your Shop. Your Brand.</strong>
      <br />
      <sub>Custom shop name, phone &amp; logo</sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="33%">
      <img src="public/assets/4_20261221_171522_0003.png" alt="Stock. Always in Control." width="100%" />
      <br />
      <strong>Stock. Always in Control.</strong>
      <br />
      <sub>Live inventory &amp; low-stock alerts</sub>
    </td>
    <td align="center" width="33%">
      <img src="public/assets/5_20261221_171522_0004.png" alt="Every Sale. One Place." width="100%" />
      <br />
      <strong>Every Sale. One Place.</strong>
      <br />
      <sub>Sales history &amp; CSV export</sub>
    </td>
    <td align="center" width="33%">
      <img src="public/assets/6_20261221_171522_0005.png" alt="Setup in 2 Minutes." width="100%" />
      <br />
      <strong>Setup in 2 Minutes.</strong>
      <br />
      <sub>Thermal printer &amp; scanner settings</sub>
    </td>
  </tr>
</table>

---

## Website Routes & Tech Stack

### Routes
- `/` — Flagship Product Landing Page
- `/privacy-policy` — Store-compliant Privacy Policy (Uptodown, Vivo V-Appstore, Palm Store & Google Play ready, effective **December 22, 2026**)
- `/support` — Quick Start Guide, FAQ Accordion & Direct Support

### Tech Stack
- **Frontend:** React 18+, TypeScript, Vite, Tailwind CSS, React Router
- **Animations:** GSAP (`ScrollTrigger`), Framer Motion, Lottie (`lottie-react`)
- **Icons:** Lucide React

---

## Local Setup & Deployment

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Type-check and build for production
npm run build
```

### Vercel Deployment
This repository includes `vercel.json` with SPA rewrite rules (`/(.*)` → `/index.html`) so `/privacy-policy` and `/support` load directly without 404 errors.

---

## Store Rollout Status

| Storefront | Status | Notes |
| :--- | :--- | :--- |
| **Uptodown** | Available | Verified Android distribution |
| **Vivo V-Appstore** | Available | Official listing for Vivo &amp; iQOO devices |
| **Palm Store** | Coming Soon | Rolling out to Tecno, Infinix &amp; itel devices |
| **Google Play** | Coming Soon | Final review in progress |

---

## Creator

<div align="center">
  <img src="src/assets/sahilcodelab-cutout.png" alt="Sahil Raza — SahilCodeLab" width="140" />

  <h3>Sahil Raza — SahilCodeLab</h3>
  <p>Solo MSME / Udyam-registered software studio in India building fast, offline-first utilities for small businesses.</p>

  <p>
    <a href="https://sahilcodelab.vercel.app">sahilcodelab.vercel.app</a> ·
    <a href="mailto:contact.sahilraza@gmail.com">contact.sahilraza@gmail.com</a>
  </p>
</div>

---

<div align="center">
  <sub>© 2026 SahilCodeLab. All rights reserved.</sub>
</div>
