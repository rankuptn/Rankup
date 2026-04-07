# Rankup Site AI Context

## Project Overview
- Brand: `Rankup`
- Type: high-converting single-page marketing site for Google Business Profile services
- Stack: static HTML/CSS/JS (`index.html`, `style.css`, `script.js`) plus optional legacy `form.html`
- Primary CTA: scroll to inline booking form (`#booking-form`) and continue on WhatsApp

## Information Architecture
- `Hero`: value proposition + quick proof stats
- `The Problem`: pain points + visual cue
- `Our Process`: 3-step workflow cards
- `What You Get`: service outcomes
- `Results`: proof metrics and ranking animation
- `Pricing`: 3 plans (Starter, Growth, Dominance)
- `Contact`: WhatsApp, phone, email, Instagram
- `Inline Form`: lead capture and WhatsApp handoff

## Brand & Visual Guidelines
- Primary accent: orange (`#FF5722`)
- Background: dark (`#0F0F0F`, cards `#1A1A1A`)
- Success accents: green (`#22c55e`, `#25D366`)
- Typography: Inter (Google Fonts)
- Voice: direct, confident, performance-first, no fluff
- UX goal: premium, fast, compact vertical rhythm, mobile-first interactions

## Core Functional Behavior
- Navigation:
  - Smooth scrolling via `.nav-link[data-target]`
  - Mobile drawer menu with overlay lock
- CTA buttons:
  - `.scroll-to-form` anchors smooth-scroll to `#booking-form`
  - Pricing CTAs pre-select package in form
- Counters:
  - `[data-counter]` animates once in viewport
  - Top rank counter uses countdown attributes (`data-countdown`, `data-countdown-start`)
- Form:
  - Client validation for name/business/phone
  - Fire-and-forget Google Apps Script POST
  - Redirect to WhatsApp with prefilled message

## Business/Contact Details (Source of Truth)
- WhatsApp base URL: `https://wa.me/+918939126080`
- Phone dial: `tel:+918939126080`
- Email: `rankup.tn@gmail.com`
- Instagram: `https://instagram.com/rankup.tn`

## Performance Notes
- Heavy animation libraries removed in favor of native IntersectionObserver + requestAnimationFrame
- External dependencies kept minimal (Lucide + font stylesheet)
- Prefer:
  - lazy loading + async decoding for non-critical images
  - explicit width/height when possible to reduce layout shift
  - minimal JS runtime and passive listeners
  - compressed WebP/AVIF assets for all JPG/PNG media

## Editing Conventions
- Keep sections compact; avoid large vertical gaps
- Maintain touch targets >= 44px on mobile
- Keep CTA pathways explicit and fast
- Preserve IDs/classes used by JS:
  - `#booking-form`, `#booking-form-inline`
  - `.scroll-to-form`, `.pkg-option`, `[data-counter]`
- If changing contact info, update both markup and JS message/links
