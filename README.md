# 🎨 Luminous Gallery - Premium Art Gallery Website

A stunning, modern art gallery website featuring high-quality artworks, interactive galleries, and a complete shopping experience.

## ✨ Features

### Design & Layout
- ✅ Clean, elegant black/white/gold color scheme
- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Smooth scrolling navigation with sticky header
- ✅ Eye-catching hero section with video background
- ✅ Professional typography (Playfair Display + Inter)

### Gallery Features
- ✅ 24 high-quality artworks from Unsplash
- ✅ Each artwork includes: title, artist, year, medium, and price
- ✅ Full-screen lightbox modal for detailed viewing
- ✅ Filter by category: All, Paintings, Photography, Sculpture, Digital Art
- ✅ Real-time search functionality
- ✅ Smooth hover effects showing artwork details
- ✅ Lazy loading for optimal performance
- ✅ Keyboard navigation support (arrow keys, escape)

### Sections Included
1. **Hero Section** - Video background with call-to-action buttons
2. **Statistics** - Animated counters showing gallery achievements
3. **Featured Gallery** - 24 curated artworks with filtering
4. **About Section** - Gallery history and features
5. **Artist Spotlight** - Featured artist with biography
6. **Exhibitions** - Current and upcoming shows
7. **Shop Section** - 12 artworks available for purchase
8. **Testimonials** - Client reviews with star ratings
9. **Newsletter Signup** - Email subscription form
10. **Contact Section** - Contact form with gallery information
11. **Footer** - Complete sitemap and social links

### Interactive Features
- ✅ Image zoom on hover
- ✅ Lightbox modal with navigation (prev/next)
- ✅ Animated statistics counters
- ✅ Working search and filter system
- ✅ Shopping cart functionality
- ✅ Add to cart from gallery or lightbox
- ✅ Social share buttons
- ✅ Form validation and submission
- ✅ Smooth scroll animations
- ✅ Back to top button
- ✅ Mobile hamburger menu
- ✅ Dark/light mode toggle
- ✅ Notification system for user feedback

### Technical Features
- ✅ Vanilla HTML5, CSS3, and JavaScript (no frameworks)
- ✅ CSS Grid and Flexbox layouts
- ✅ CSS custom properties (variables)
- ✅ Smooth CSS animations and transitions
- ✅ Intersection Observer for lazy loading
- ✅ LocalStorage for theme preference
- ✅ Semantic HTML for SEO
- ✅ Meta tags and Open Graph tags
- ✅ Accessibility features (ARIA, keyboard navigation)
- ✅ Performance optimizations (debouncing, lazy loading)
- ✅ Responsive images with proper dimensions
- ✅ Print-friendly styles

### Performance
- ✅ Optimized images via Unsplash CDN
- ✅ Lazy loading for images
- ✅ Debounced scroll events
- ✅ Efficient DOM manipulation
- ✅ Minimal and clean code
- ✅ Fast loading times

### Accessibility
- ✅ Semantic HTML structure
- ✅ Keyboard navigation support
- ✅ Focus management in modals
- ✅ ARIA labels where needed
- ✅ High contrast colors
- ✅ Reduced motion support

## 🚀 Getting Started

### Option 1: Open Directly
Simply open `index.html` in your web browser:
- Double-click `index.html`
- Or right-click and select "Open with" → Your browser

### Option 2: Local Server (Recommended)
For the best experience, use a local server:

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using Node.js (http-server):**
```bash
npx http-server -p 8000
```

**Using PHP:**
```bash
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

### Option 3: VS Code Live Server
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 📁 File Structure

```
art/
├── index.html       # Main HTML file with complete structure
├── styles.css       # Complete CSS styling with animations
├── script.js        # JavaScript functionality and interactions
└── README.md        # This file
```

## 🎨 Color Palette

- **Primary Black:** `#0a0a0a`
- **Dark Gray:** `#2a2a2a`
- **Medium Gray:** `#666666`
- **Light Gray:** `#e5e5e5`
- **White:** `#ffffff`
- **Gold (Accent):** `#d4af37`
- **Emerald:** `#2d5f4f`

## 🖼️ Artwork Details

The gallery features 24 unique artworks across 4 categories:
- **Paintings:** 8 pieces
- **Photography:** 6 pieces
- **Sculpture:** 4 pieces
- **Digital Art:** 6 pieces

All images are sourced from Unsplash with optimized dimensions (800x1000px).

## 🛠️ Customization

### Adding New Artworks
Edit the `artworks` array in `script.js`:

```javascript
{
    id: 25,
    title: "Your Artwork Title",
    artist: "Artist Name",
    year: 2024,
    medium: "Medium Type",
    price: 10000,
    category: "painting", // painting, photography, sculpture, digital
    image: "https://images.unsplash.com/photo-ID?w=800&h=1000&fit=crop&q=85"
}
```

### Changing Colors
Edit CSS variables in `styles.css`:

```css
:root {
    --primary-black: #0a0a0a;
    --gold: #d4af37;
    /* ... other colors */
}
```

### Modifying Content
All content can be edited directly in `index.html`:
- Hero section text
- About section content
- Exhibition details
- Contact information
- Footer links

## ✅ Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Responsive Breakpoints

- **Desktop:** 1024px and up
- **Tablet:** 768px - 1023px
- **Mobile:** 480px - 767px
- **Small Mobile:** Below 480px

## 🎯 Features Breakdown

### Navigation
- Sticky header that appears on scroll
- Smooth scrolling to sections
- Mobile hamburger menu
- Active link highlighting

### Gallery
- Grid layout with 3-4 columns (responsive)
- Hover effects reveal artwork details
- Click to open full-screen lightbox
- Filter buttons for categories
- Live search functionality

### Lightbox
- Full-screen image viewing
- Previous/Next navigation
- Keyboard controls (←, →, Esc)
- Add to cart directly from lightbox
- Share functionality

### Shopping Cart
- Floating cart icon with item count
- Slide-in cart panel
- Add/remove items
- Price calculation
- Persistent across page

### Forms
- Contact form with validation
- Newsletter subscription
- Success notifications
- Form reset after submission

### Animations
- Fade-in hero section
- Scroll-triggered animations
- Counter animations for statistics
- Smooth hover transitions
- Loading screen on page load

## 🔧 Technical Details

### JavaScript Features
- ES6+ syntax
- Modular code organization
- Event delegation
- LocalStorage usage
- Intersection Observer API
- Debouncing for performance

### CSS Features
- CSS Grid and Flexbox
- Custom properties (variables)
- Smooth transitions
- Keyframe animations
- Media queries
- Print styles

## 📈 Performance Optimization

- Lazy loading images
- Debounced scroll events
- Efficient DOM queries
- Optimized animations
- Minimal repaints/reflows
- CDN-hosted fonts

## 🌐 SEO Features

- Semantic HTML5 elements
- Meta description
- Open Graph tags
- Proper heading hierarchy
- Alt text for images
- Clean URL structure

## 💡 Tips for Best Experience

1. **Use a local server** for best performance
2. **Test on multiple devices** to see responsive design
3. **Try dark mode toggle** for different viewing experience
4. **Use keyboard navigation** in lightbox (arrow keys)
5. **Test the cart** by adding items from gallery or shop
6. **Try the filters** to see different artwork categories
7. **Search artworks** by title, artist, or medium

## 🎉 Production Ready

This website is **production-ready** and includes:
- ✅ Clean, commented code
- ✅ Proper error handling
- ✅ Accessibility features
- ✅ Mobile optimization
- ✅ Performance optimization
- ✅ Cross-browser compatibility
- ✅ SEO optimization

## 📝 Notes

- All images are from Unsplash and are royalty-free
- Video background fallback is included
- Forms are client-side only (no backend)
- Cart data is not persisted (refresh will clear)
- All transitions respect `prefers-reduced-motion`

## 🚀 Deployment

To deploy this website:

1. **Static Hosting (GitHub Pages, Netlify, Vercel):**
   - Just upload all files to your hosting service
   - No build process needed

2. **Traditional Web Server:**
   - Upload files to your server via FTP
   - Ensure proper file permissions

3. **WordPress/CMS:**
   - Use as a custom page template
   - Adjust paths as needed

## 🤝 Credits

- **Design & Development:** Custom build
- **Images:** Unsplash (unsplash.com)
- **Fonts:** Google Fonts (Playfair Display, Inter)
- **Icons:** Unicode emoji

## 📄 License

This is a demonstration project. You're free to use and modify it for your own purposes.

---

**Enjoy your premium art gallery website! 🎨✨**

For any questions or issues, please refer to the code comments in the source files.