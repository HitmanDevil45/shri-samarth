# Shri Samarth Clinic Website – PRD

## Original problem statement
Build a premium, modern, fully responsive healthcare website for Shri Samarth Clinic (Pediatrician & Gynaecologist), Kautha, Nanded. Phone 90307 98307. Address: SAMARTH CLINIC NARSINH CHOWK, Old Kautha Rd, opposite SBI BANK, Kautha, Nanded, Maharashtra 431603. 81 Google reviews, all 5 stars. Sections: sticky navbar, hero, trust highlights, about, services (6 pediatrics + 6 gynecology), dedicated pediatrics, dedicated gynecology, why choose us, Google reviews aggregate (no fake reviews), contact with click-to-call, WhatsApp, Google Maps, appointment form opening WhatsApp (+91) with prefilled message and clear "clinic must confirm" note, footer. Palette #70B7AE/#245C5A/#FAF9F6/#F5D6C8/#E6F0E9/#293536; DM Serif Display/Playfair + Manrope/DM Sans. Framer Motion animations, SEO for local searches, MedicalClinic structured data, no invented doctor details, hours, fees or claims.

User choices: Google reviews link provided (Google search for clinic reviews); WhatsApp only (no storage); stock photos.

## Architecture
- Frontend-only React (CRA template, platform standard instead of Vite) + Tailwind + framer-motion + lenis + lucide-react.
- Data in src/data/clinic.js; components in src/components/*. Images stored locally in public/images (webp).
- SEO: title, meta description, keywords, OG/Twitter, MedicalClinic JSON-LD (address, phone, aggregateRating), SVG favicon.

## Implemented (2026-12-02)
- Navbar (scroll blur, circular-reveal mobile menu), kinetic hero (masked line reveal, arch clip reveal, mouse 3D tilt, parallax, floating badges), slow editorial marquee, animated counters, about, tabbed services, pediatrics & gynecology sections, why-us list, reviews aggregate card, contact with WhatsApp form + validation, map embed, footer.

## Backlog
- P1: Real clinic photos, doctor profile (once confirmed), opening hours, real Google review excerpts (with permission)
- P2: Marathi/Hindi language toggle, sitemap.xml/robots.txt, FAQ section
