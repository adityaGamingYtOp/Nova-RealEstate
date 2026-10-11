# Aurelis Developments — Luxury Real Estate Web Experience

> **Portfolio Showcase Demo** crafted by **NovaCreatives** to exhibit high-end real-estate digital design, interactive property discovery, GSAP ScrollTrigger motion systems, and accessible frontend architecture.

---

## 🏛️ Architectural Context & Intent

Aurelis Developments is a fictional luxury residential developer conceived for Gujarat, India (Surat coastal and riverfront enclaves). The digital experience draws architectural inspiration from:
- **Primary Structural & Discovery Reference**: [Ananya01Agrawal/Real-Estate-Booking-Website](https://github.com/Ananya01Agrawal/Real-Estate-Booking-Website) (Homyz structure: hero split with accent circle, counter metrics, interactive search bar, 2×2 contact mode matrix, expandable value accordion, and inquiry flow).
- **Aesthetic Inspiration**: Predominantly white, warm-neutral, limestone palette inspired by [Ciel Homes](https://www.cielhomes.in/).

---

## 🛠️ Technology Architecture

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack, Partial Prerendering)
- **UI Library**: React 19, TypeScript
- **Styling**: Tailwind CSS v4 with custom warm-neutral tokens
- **Typography**: Playfair Display (editorial serif) & Geist Sans / Mono (clean modern sans)
- **Animation System**: GSAP 3.15 + ScrollTrigger via `@gsap/react` with `prefers-reduced-motion` compliance
- **State Management**: `FavoritesContext` with client-side `localStorage` persistence
- **Testing & QA**: Playwright automated visual & functional audit suite

---

## 🚀 Local Development

1. **Clone & Navigate**:
   ```bash
   cd aurelis-developments
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Verify TypeScript & Production Build**:
   ```bash
   npx tsc --noEmit
   npm run build
   ```

---

## 🌐 Deploying to Vercel

### Option 1: Vercel CLI (Recommended)
From the `aurelis-developments` project directory:
```bash
npm install -g vercel
vercel
```
When prompted:
- **Set up and deploy?**: `Y`
- **Which scope?**: Choose your personal or team account
- **Link to existing project?**: `N`
- **What’s your project’s name?**: `aurelis-developments`
- **In which directory is your code located?**: `./` (or specify the subfolder path if deployed from a monorepo)

For production deployment:
```bash
vercel --prod
```

### Option 2: Vercel Dashboard via GitHub
1. Push this directory to your GitHub repository.
2. Log into [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your repository.
4. **Important (if nested in a parent repo)**:
   - Under **Root Directory**, set the path to: `aurelis-developments` (or your chosen repository subfolder).
5. Framework Preset: **Next.js** (detected automatically).
6. Build Command: `npm run build`
7. Output Directory: `.next`
8. Click **Deploy**.

---

## ⚖️ Portfolio Demonstration Notice

All property listings, pricing metrics (e.g. ₹ 6.2 – 14.2 Cr), floor areas, architectural specifications, and client salons represented on this website are **illustrative demonstration concepts** created for portfolio presentation. 

Interactive booking, newsletter, and contact forms record simulated requests within the client session and do not trigger live external emails or financial transactions.
