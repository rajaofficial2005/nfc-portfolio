# Rajaram Sridhar — Executive Digital Business Card & Portfolio

A mobile-first, ultra-fast executive portfolio (`React + Vite + Tailwind CSS + Lucide Icons`).

## Features
- **Instant Mobile Experience**: Obsidian dark theme (`#101010`), blue glassmorphic accents, and sticky mobile bottom action dock (`Save`, `WhatsApp`, `QR Code`, `Share`).
- **One-Tap Save Contact (`.vcf`)**: Dynamically generates a standards-compliant vCard 3.0 file from `src/data/portfolioData.js`.
- **Live QR Code Modal + PNG Download**: Generates a high-contrast QR code pointing to the live portfolio URL using `qrcode.react`.
- **Native Web Share API**: Uses native mobile share sheets with automatic clipboard fallback on desktop.
- **Downloadable Resume PDF**: Serves `public/resume.pdf` directly with zero latency.
- **SEO & Social Previews**: Open Graph, Twitter Card, JSON-LD `Person` schema, and custom SVG favicon (`public/favicon.svg`).

## How to Customize Your Information
Everything is centralized in a single file:

1. **Personal Info, Experience, Skills, Projects, Achievements & Links**
   Edit `src/data/portfolioData.js`. Every field (name, headline, WhatsApp number, LinkedIn, GitHub, email, phone, projects, etc.) lives there.
2. **Profile Photo**
   Drop your photo into `public/images/profile.jpg` (or `.webp`) and update `profile.avatarUrl` in `src/data/portfolioData.js` to `'/images/profile.jpg'`.
3. **Resume PDF**
   Replace `public/resume.pdf` with your actual resume PDF file.
4. **Project Images**
   Drop images into `public/images/` and update each project's `image` path in `src/data/portfolioData.js`.

## Scripts
```bash
npm install
npm run dev      # Start local dev server
npm run build    # Create deploy-ready production bundle in dist/
npm run preview  # Preview production bundle locally
```
