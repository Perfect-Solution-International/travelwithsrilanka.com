# Travel with Sri Lanka · by Hobby & Tours

> **Official Website & Digital Platform for Luxury Ceylon Expeditions**  
> Developed and maintained by **[Perfect Solution International (Pvt) Ltd](https://www.perfectsolutioninternational.com)**.

---

## 🌟 Overview

**Travel with Sri Lanka** (by *Hobby & Tours*) is a premier private tour and luxury travel platform showcasing Sri Lanka's finest destinations, bespoke itineraries, wildlife safaris, and boutique stays. 

The website is engineered with a custom **Liquid Glass 3D Dark Design System**, offering a fast, responsive, and seamless booking experience.

---

## ✨ Key Features

- **Curated Tour Packages**: Handcrafted multi-day expeditions (Grand Ceylon Odyssey, Wild Safari, Romance & Honeymoon, etc.).
- **Interactive Trip Planner & Cost Calculator**: Dynamic real-time estimation for custom days, traveler counts, vehicle tiers, and accommodation classes.
- **Enchanting Destinations**: Dedicated showcases for Ella, Sigiriya, Mirissa, Yala National Park, Nuwara Eliya, and Kandy.
- **Integrated Booking & Inquiry Desk**: Direct contact form and one-click WhatsApp concierge integration.
- **Traveler Protection & Trust**: Comprehensive safety charters, transparent pricing, and verified guest testimonials.
- **High-Performance Architecture**: 
  - Ultra-fast page loads with Next.js App Router
  - High-fidelity lossless image optimization via `sharp` & WebP
  - Dynamic ambient aurora lighting and topographic vector contours

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router, Server Components & Route Handlers)
- **Library**: [React 18](https://react.dev/)
- **Styling**: Pure Modern CSS with CSS Custom Properties, Glassmorphism, and Responsive Grid/Flexbox
- **Image Optimization**: High-efficiency WebP/MozJPEG processing with [`sharp`](https://sharp.pixelplumbing.com/)
- **Process Management**: [PM2](https://pm2.keymetrics.io/) (`ecosystem.config.js`)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.x, v20.x, or later recommended)
- `npm` or `pnpm`

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Perfect-Solution-International/travelwithsrilanka.com.git
   cd travelwithsrilanka.com
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) (or `http://localhost:3001`) in your browser.

4. **Production Build & Launch:**
   ```bash
   npm run build
   npm run start
   ```

---

## 📁 Project Structure

```text
hobbyntours.com/
├── app/                      # Next.js App Router (Pages, Layouts & APIs)
│   ├── contact/              # Contact & Concierge Inquiry Page
│   ├── destinations/         # Destinations Showcase Page
│   ├── packages/             # Tour Packages Page
│   ├── reviews/              # Verified Guest Reviews Page
│   ├── trip-planner/         # Interactive Cost Calculator Page
│   ├── why-us/               # Brand Pillars & Fleet Showcase Page
│   ├── globals.css           # Global Design Tokens, Glassmorphism & Animations
│   ├── layout.jsx            # Root HTML & Head Configuration
│   └── page.jsx              # Main Home Landing Page
├── components/               # Modular UI Components (Navbar, Hero, Footer, etc.)
├── data/                     # Local JSON storage for reviews & inquiries
├── public/                   # Static assets, vector patterns, optimized media & brand logos
├── ecosystem.config.js       # PM2 Production Deployment Configuration
└── package.json              # Project metadata & dependencies
```

---

## 📄 License & Proprietary Rights

&copy; 2026 **Travel with Sri Lanka by Hobby & Tours**. All rights reserved.  
Proprietary software engineered by **Perfect Solution International (Pvt) Ltd**.

