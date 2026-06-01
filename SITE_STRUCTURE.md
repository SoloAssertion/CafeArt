# Premium Cafe Website - Site Structure & Content Plan

## SEO Strategy

**Primary Keywords:** Premium artisanal coffee, specialty cafe, handcrafted pastries, coffee shop near me, specialty espresso

**Meta Information:**
- Site Title: The Artisan Roast | Premium Specialty Coffee & Pastries
- Site Description: Experience premium artisanal coffee and freshly baked pastries at The Artisan Roast. Specialty espresso drinks, single-origin beans, and handcrafted pastries in a warm, welcoming atmosphere.
- Canonical URLs: All pages use self-referential canonical tags
- Open Graph tags: Implemented for social sharing with hero images
- Schema markup: LocalBusiness, Organization, and Product schema for rich snippets

**On-Page SEO:**
- Semantic HTML structure with proper heading hierarchy (H1 → H2 → H3)
- Image alt text for all visual assets (descriptive, keyword-relevant)
- Internal linking strategy between pages
- Mobile-first responsive design for Core Web Vitals
- Fast-loading compressed images (WebP format)
- Structured data for business hours, location, menu items

---

## Page Structure

### 1. Home Page (/)
**Purpose:** Hero landing page introducing the cafe brand and key offerings

**Sections:**
- **Navigation Bar:** Sticky header with logo, menu links (About, Menu, Contact), responsive hamburger for mobile
- **Hero Section:** Full-width hero image (latte art) with gradient overlay, headline "Craft Your Perfect Cup", subheading, CTA button
- **Featured Menu Preview:** Bento grid showcasing 6 signature items (Espresso, Cappuccino, Latte, Croissant, Pain au Chocolat, Artisan Bread)
- **About Us:** Short description of cafe philosophy, commitment to quality
- **Why Choose Us:** Three-column feature section (Artisanal Quality, Premium Ingredients, Warm Atmosphere)
- **Testimonials:** Customer quotes with star ratings
- **Newsletter Signup:** Email subscription form
- **Footer:** Contact info, hours, social links, copyright

**SEO Elements:**
- H1: "The Artisan Roast - Premium Specialty Coffee & Pastries"
- Meta description: 160 characters covering main offerings
- Schema: LocalBusiness with address, phone, hours

---

### 2. Menu Page (/menu)
**Purpose:** Showcase full menu with bento grid layout

**Sections:**
- **Hero:** Menu page header with tagline "Discover Our Offerings"
- **Menu Categories:** Tabs/buttons for Coffee, Tea, Pastries, Breakfast, Lunch
- **Bento Grid Menu:** Dynamic grid with varied-size cards:
  - Small cards (1x1): Individual items with icon, name, price
  - Medium cards (2x1): Featured items with image, description, price
  - Large cards (2x2): Signature items with full description, image, price
- **Item Details:** Hover/tap to reveal full description, ingredients, dietary info
- **Customization Guide:** How to customize drinks (milk options, syrups, etc.)

**SEO Elements:**
- H1: "Our Menu - Premium Coffee, Tea & Pastries"
- Meta description: Focus on menu variety and specialty items
- Schema: Product schema for each menu item with price, description

---

### 3. About Page (/about)
**Purpose:** Tell the cafe's story and build brand connection

**Sections:**
- **Our Story:** Narrative about cafe founding, philosophy, commitment to quality
- **The Team:** Photos and bios of key staff/baristas
- **Sourcing:** Information about single-origin beans, local pastry suppliers
- **Sustainability:** Eco-friendly practices, compostable cups, fair trade commitment
- **Awards & Recognition:** Any certifications or accolades

**SEO Elements:**
- H1: "About The Artisan Roast - Our Story & Values"
- Meta description: Brand story and values
- Schema: Organization schema with founding date, mission

---

### 4. Contact Page (/contact)
**Purpose:** Provide location, hours, and contact methods

**Sections:**
- **Location & Hours:** Address, phone, email, business hours with day-of-week breakdown
- **Map Integration:** Embedded map showing cafe location
- **Contact Form:** Name, email, message fields with validation
- **Social Links:** Instagram, Facebook, Twitter icons
- **Parking & Access:** Information about parking, accessibility, WiFi

**SEO Elements:**
- H1: "Contact The Artisan Roast - Visit Us Today"
- Meta description: Location, hours, contact information
- Schema: LocalBusiness with full contact details, hours, coordinates

---

## Bento Grid Menu Design

**Grid Layout (Desktop):**
- 4-column grid with 12-row span total
- Varied card sizes:
  - Small cards: 1 column × 1 row (individual items)
  - Medium cards: 2 columns × 1 row (featured items)
  - Large cards: 2 columns × 2 rows (signature items)

**Card Styling:**
- Background: Warm cream (#FFF8F0) with subtle texture overlay
- Border: 2px solid terracotta (#C85A3A) on hover
- Shadow: Soft shadow (0 8px 24px rgba(62, 39, 35, 0.12))
- Hover effect: Scale 1.02, shadow expansion, border color change
- Tap effect (mobile): Border highlight, slight scale, no hover effects

**Responsive Behavior (Mobile):**
- Collapses to 2-column grid on tablets (768px)
- Single column on mobile (< 640px)
- Touch-friendly card heights (min 120px)
- Swipe-based navigation for category tabs

---

## Typography System

**Font Stack:**
- Headings: Merriweather (serif, 700 weight) - elegant, warm
- Body: Raleway (sans-serif, 400/600 weight) - clean, readable
- Accents: Fredoka One (rounded, 400 weight) - playful, friendly

**Hierarchy:**
- H1: 3.2rem (51px), Merriweather 700, line-height 1.2
- H2: 1.8rem (29px), Merriweather 700, line-height 1.3
- H3: 1.1rem (18px), Raleway 600, line-height 1.4
- Body: 0.95rem (15px), Raleway 400, line-height 1.6
- Small: 0.85rem (14px), Raleway 400, line-height 1.5

---

## Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Terracotta | #C85A3A | Primary accent, borders, CTAs |
| Sage Green | #9CAF88 | Secondary accent, highlights |
| Deep Chocolate | #3E2723 | Text, dark elements |
| Warm Cream | #FFF8F0 | Background, cards |
| Off-White | #FAFAF8 | Secondary background |
| Light Gray | #E8E6E1 | Borders, dividers |

---

## Interaction Patterns

**Desktop:**
- Hover states: Scale 1.02, shadow expansion, color transitions (200ms)
- Links: Underline on hover, terracotta color
- Buttons: Scale 0.97 on click, smooth 160ms transition
- Menu items: Smooth color fade on hover, no scale

**Mobile:**
- Tap feedback: Border highlight, slight scale (1.01), no hover effects
- Swipe: Category navigation, smooth scroll
- Touch targets: Minimum 44px × 44px for accessibility
- No hover states (all interactions are tap-based)

**Animations:**
- All transitions: 180-220ms duration
- Easing: cubic-bezier(0.23, 1, 0.32, 1) for snappy feel
- Section reveals: Fade-in on scroll with 80ms stagger
- Scroll animations: Parallax on hero images (desktop only)

---

## Mobile Optimization

**Responsive Breakpoints:**
- Mobile: < 640px (single column, full-width)
- Tablet: 640px - 1024px (2-3 columns)
- Desktop: > 1024px (4-column grid)

**Touch-First Design:**
- All interactive elements: 44px minimum height/width
- Buttons: Large, easy-to-tap targets
- Forms: Large input fields, clear labels
- Navigation: Hamburger menu on mobile, full nav on desktop
- Swipe gestures: Category tabs, image galleries

**Performance:**
- Lazy loading for images below fold
- Compressed WebP images for faster loading
- Minimal JavaScript (vanilla JS only)
- CSS animations preferred over JS animations
- Font loading: Google Fonts with font-display: swap

---

## Accessibility Standards

- WCAG 2.1 Level AA compliance
- Semantic HTML structure (nav, main, footer, article, section)
- Proper heading hierarchy (no skipped levels)
- Alt text for all images (descriptive, keyword-relevant)
- Color contrast: 4.5:1 for normal text, 3:1 for large text
- Focus indicators: Visible outline on all interactive elements
- Form labels: Associated with inputs via <label> elements
- Skip links: Jump to main content
- Keyboard navigation: All features accessible via keyboard

---

## Performance Targets

- Lighthouse Score: 90+
- First Contentful Paint (FCP): < 1.5s
- Largest Contentful Paint (LCP): < 2.5s
- Cumulative Layout Shift (CLS): < 0.1
- Time to Interactive (TTI): < 3.5s
- Total Bundle Size: < 150KB (gzipped)
