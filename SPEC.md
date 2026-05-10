# BioGenAI — Specification

## 1. Concept & Vision

BioGenAI is a snappy, creator-focused tool that generates platform-perfect bios for TikTok, YouTube, Instagram, and Twitter in seconds. The landing page sells the dream: your first impression, algorithm-optimized, generated — not tweaked for hours. The vibe is dark, bold, and confident. Like a creator tool that actually gets it.

## 2. Design Language

- **Aesthetic:** Dark, punchy, creator-forward. Not corporate SaaS — more like a premium creator tool that respects the hustle.
- **Color Palette:**
  - Background: `#0f0f0f`
  - Surface: `#161616`
  - Border: `#262626`
  - Primary: `#e11d48` (rose — personality, energy)
  - Secondary: `#f97316` (orange — warmth, action)
  - Success: `#22c55e`
  - Text: `#fafafa`
  - Muted: `#666666`
- **Typography:** Inter (Google Fonts)
- **Spatial System:** Generous padding, breathing room between sections. Cards use rounded-xl with border.
- **Motion:** Subtle fade-ins on scroll, hover scale on buttons/cards, loading skeleton animation on bio preview.
- **Icons:** Lucide React (consistent, clean)

## 3. Layout & Structure

- **NavBar:** Logo left | Features | Platforms | Pricing center-aligned | Try Free CTA right
- **Hero:** Full-width, large headline, subtext, CTA. Visual anchor.
- **Bio Preview:** Interactive mock — form on left, generated bios on right (loading state → 5 options)
- **Features Grid:** 2x3 grid of feature cards with icons
- **How It Works:** 3 numbered steps, horizontal on desktop
- **Stats Bar:** Social proof numbers (creators served, bios generated, etc.)
- **Testimonials:** 3 creator cards with follower growth metrics
- **Pricing:** 3-column pricing cards (Starter/Growth/Pro)
- **CTA:** Bold section before footer
- **Footer:** Simple, minimal

## 4. Features & Interactions

### Bio Preview Interactive Demo
- Left panel: inputs (Niche dropdown, Audience Size, Content Style dropdown)
- Right panel: 5 generated bio options as cards
- "Generate" button triggers 2-second loading skeleton, then shows mock bios
- Each bio card has: platform badge (TikTok/YouTube/Instagram/Twitter), bio text, copy button
- Copy button shows "Copied!" for 2s then resets

### NavBar
- Sticky, blur backdrop
- Mobile: hamburger menu with slide-down drawer

### Pricing Cards
- Hover: slight scale + glow effect
- "Growth" card highlighted as recommended

## 5. Component Inventory

- `Navbar` — logo, nav links, CTA button
- `Hero` — headline, subtext, CTA
- `BioPreview` — interactive form + generated bios grid
- `FeatureCard` — icon + title + description
- `StepCard` — number + title + description
- `StatBar` — numbers with labels
- `TestimonialCard` — avatar placeholder, name, quote, follower growth
- `PricingCard` — tier name, price, features list, CTA
- `CTA` — bold headline + button
- `Footer` — logo + links

## 6. Technical Approach

- **Framework:** Next.js 15 App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (syntax: `@import "tailwindcss";` + `@theme {}`)
- **Icons:** Lucide React
- **Font:** Inter via Google Fonts (next/font)
- **Deployment:** Vercel (auto-detected from Next.js)

## 7. Pricing Tiers

| Tier | Price | Bios/mo | Platforms | Extras |
|------|-------|---------|-----------|--------|
| Starter | $0 | 3 | All | — |
| Growth | $9/mo | 15 | All | Variations |
| Pro | $19/mo | Unlimited | All | Variations + Keyword Tracking |

## 8. Pages

- Single page: `app/page.tsx` (landing page)
- Layout: `app/layout.tsx` (fonts, metadata)
- Globals: `app/globals.css` (Tailwind + theme)