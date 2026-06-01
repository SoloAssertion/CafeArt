# The Artisan Roast - Premium Cafe Website

A high-quality, premium-looking vanilla HTML/CSS/JavaScript website for an artisanal coffee shop. Built with a focus on responsive design, SEO optimization, and exceptional user experience across desktop and mobile devices.

## 🎨 Design Philosophy

**Warm Artisanal Craft** - The website features a warm, inviting aesthetic that celebrates coffee craftsmanship through:

- **Color Palette:** Terracotta (#C85A3A), Sage Green (#9CAF88), Deep Chocolate (#3E2723), Warm Cream (#FFF8F0)
- **Typography:** Merriweather (elegant headings), Raleway (clean body text), Fredoka One (playful accents)
- **Key Elements:** Textured backgrounds, hand-drawn illustrations, organic bento grid layouts, watercolor aesthetics
- **Interactions:** Smooth hover effects (desktop), tap-to-expand cards (mobile), scroll-triggered animations

## 📋 Project Structure

```
premium-cafe-website/
├── index.html              # Home page with hero and featured menu
├── menu.html               # Full menu with bento grid and category filtering
├── about.html              # About page with story, team, and values
├── contact.html            # Contact page with form, map, and FAQ
├── styles.css              # Global styles with responsive design
├── script.js               # Vanilla JavaScript for interactions
├── robots.txt              # SEO - search engine crawling rules
├── sitemap.xml             # SEO - XML sitemap for indexing
└── README.md               # This file
```

## 🚀 Features

### Responsive Design
- **Mobile-First Approach:** Optimized for all screen sizes (320px - 4K+)
- **Touch-Friendly:** 44px+ tap targets, swipe-based navigation on mobile
- **Desktop Enhancements:** Hover effects, smooth transitions, cursor-based interactions
- **Breakpoints:** Mobile (<640px), Tablet (640-1024px), Desktop (>1024px)

### Bento Grid Menu
- **Dynamic Layout:** Varied-size cards (small, medium, large) creating visual interest
- **Category Filtering:** Filter menu items by category (Coffee, Tea, Pastries, Breakfast)
- **Responsive Behavior:** Collapses from 4-column to 2-column to 1-column on smaller screens
- **Featured Items:** Special styling for signature menu items

### SEO Optimization
- **Semantic HTML:** Proper heading hierarchy, semantic tags (nav, main, footer, section, article)
- **Meta Tags:** Comprehensive meta descriptions, Open Graph tags, Twitter cards
- **Structured Data:** LocalBusiness schema, Organization schema, Product schema
- **Performance:** Lazy loading, compressed images (WebP format), minimal JavaScript
- **Accessibility:** WCAG 2.1 Level AA compliance, proper ARIA labels, keyboard navigation
- **Sitemap & Robots:** XML sitemap and robots.txt for search engine indexing

### Mobile Optimization
- **Touch Interactions:** Tap-to-expand cards, swipe-based navigation, no hover states on touch devices
- **Performance:** Lazy loading images, optimized CSS, minimal JavaScript execution
- **Accessibility:** Large touch targets, clear focus indicators, keyboard navigation support
- **Responsive Typography:** Font sizes scale appropriately for readability

### Animations & Interactions
- **Smooth Transitions:** 180-220ms transitions with snappy easing (cubic-bezier(0.23, 1, 0.32, 1))
- **Desktop Hover Effects:** Scale transforms, color changes, shadow expansion
- **Mobile Tap Effects:** Visual feedback with border highlights and subtle scaling
- **Scroll Animations:** Fade-in effects with staggered timing for section reveals
- **Reduced Motion Support:** Respects prefers-reduced-motion for accessibility

## 🛠️ Technical Stack

- **HTML5:** Semantic markup with proper structure
- **CSS3:** Modern CSS with custom properties, grid, flexbox, and animations
- **Vanilla JavaScript:** No frameworks - lightweight and performant
- **Google Fonts:** Merriweather, Raleway, Fredoka One
- **Image Optimization:** WebP format with fallbacks

## 📱 Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance Targets

- **Lighthouse Score:** 90+
- **First Contentful Paint (FCP):** < 1.5s
- **Largest Contentful Paint (LCP):** < 2.5s
- **Cumulative Layout Shift (CLS):** < 0.1
- **Time to Interactive (TTI):** < 3.5s
- **Total Bundle Size:** < 150KB (gzipped)

## 🎯 Key Pages

### Home (index.html)
- Hero section with call-to-action
- Featured menu preview (bento grid)
- Why choose us section
- Customer testimonials
- Newsletter signup

### Menu (menu.html)
- Full menu with category filtering
- Bento grid layout with varied card sizes
- Dietary information for each item
- Customization guide (milk options, flavor shots, temperature)

### About (about.html)
- Cafe story and mission
- Core values (sustainability, fair trade, quality, community)
- Team member profiles
- Sourcing and sustainability practices
- Awards and recognition

### Contact (contact.html)
- Location and hours
- Contact form with validation
- Embedded Google Map
- FAQ section
- Amenities list

## 🔧 Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --color-terracotta: #C85A3A;
    --color-sage: #9CAF88;
    --color-chocolate: #3E2723;
    --color-cream: #FFF8F0;
    /* ... more variables */
}
```

### Typography
Modify font families and sizes in `styles.css`:
```css
--font-serif: 'Merriweather', serif;
--font-sans: 'Raleway', sans-serif;
--font-accent: 'Fredoka One', cursive;
```

### Content
Update business information in HTML files:
- Address, phone, email in footer and contact page
- Business hours in footer and contact page
- Menu items in menu.html
- Team information in about.html

### Images
Replace image URLs with your own:
- Hero images in index.html, menu.html, about.html
- Team member images in about.html
- Map embed in contact.html

## 🚀 Deployment

### Static Hosting (Recommended)
This is a static website with no backend requirements. Deploy to:
- **Netlify:** Drag and drop or connect GitHub
- **Vercel:** Connect GitHub repository
- **GitHub Pages:** Push to gh-pages branch
- **AWS S3 + CloudFront:** Upload files to S3 bucket
- **Manus:** Built-in hosting with custom domain support

### Local Development
Simply open `index.html` in a web browser or use a local server:
```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js http-server
npx http-server

# Using PHP
php -S localhost:8000
```

## 📊 SEO Checklist

- [x] Semantic HTML structure
- [x] Meta descriptions for all pages
- [x] Open Graph tags for social sharing
- [x] Structured data (LocalBusiness, Organization, Product)
- [x] Mobile-responsive design
- [x] Fast page load times
- [x] XML sitemap
- [x] Robots.txt
- [x] Accessible color contrast
- [x] Descriptive image alt text
- [x] Internal linking strategy
- [x] Keyboard navigation support

## ♿ Accessibility Features

- **WCAG 2.1 Level AA Compliance**
- **Semantic HTML:** Proper heading hierarchy, semantic tags
- **ARIA Labels:** Descriptive labels for screen readers
- **Color Contrast:** 4.5:1 for normal text, 3:1 for large text
- **Focus Indicators:** Visible outline on all interactive elements
- **Keyboard Navigation:** All features accessible via keyboard
- **Skip Links:** Jump to main content
- **Reduced Motion:** Respects prefers-reduced-motion preference

## 📈 Analytics Integration

The website includes hooks for analytics tracking:
- Page view tracking
- Event tracking for external links
- Form submission tracking

To enable analytics, add your tracking code to `script.js`.

## 🔒 Security

- **No external dependencies:** Reduces attack surface
- **Content Security Policy:** Consider adding CSP headers
- **HTTPS:** Always serve over HTTPS in production
- **Form validation:** Client-side and server-side validation recommended

## 📝 License

This project is provided as-is for use by The Artisan Roast cafe.

## 🤝 Support

For questions or issues, contact:
- Email: hello@theartisanroast.com
- Phone: (555) 0123

---

**Built with ❤️ for The Artisan Roast**
