# Turner Quality Tax PWA - Code Map & Structure

**Last Updated:** April 17, 2026  
**Repository:** https://github.com/newurbaninfluence-lgtm/turner-tax-pwa  
**Domain:** turnerqualitytaxservice.com  
**Tech Stack:** Vite + React 18 + React Router v6 + PWA

---

## 📁 PROJECT STRUCTURE

```
turner-tax-pwa/
├── public/
│   ├── manifest.json          # PWA manifest (installability config)
│   ├── sw.js                  # Service worker (offline support)
│   ├── robots.txt             # Search engine crawler instructions
│   └── vite.svg              # Default favicon (replace with TQ logo)
│
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── Navigation.jsx    # Top navigation bar (TQ logo + menu)
│   │   ├── Footer.jsx        # Footer with NUI backlink
│   │   ├── Hero.jsx          # Homepage hero section
│   │   └── ServiceCard.jsx   # Service preview cards
│   │
│   ├── pages/                # Route pages (React Router)
│   │   ├── Home.jsx          # Homepage (/)
│   │   ├── Services.jsx      # Services page (/services)
│   │   ├── About.jsx         # About page (/about)
│   │   ├── Contact.jsx       # Contact page (/contact)
│   │   └── GetStarted.jsx    # Intake form (/get-started)
│   │
│   ├── styles/               # CSS modules & global styles
│   │   ├── global.css        # CSS variables, fonts, resets
│   │   ├── Navigation.css    # Navigation styling
│   │   ├── Footer.css        # Footer styling
│   │   └── pages/            # Page-specific styles
│   │       ├── Home.css
│   │       ├── Services.css
│   │       ├── About.css
│   │       ├── Contact.css
│   │       └── GetStarted.css
│   │
│   ├── utils/                # Helper functions
│   │   ├── sitemap.js        # Sitemap generation utility
│   │   └── analytics.js      # GA4/Meta Pixel tracking
│   │
│   ├── App.jsx               # Main app with Router setup
│   ├── App.css               # App-level styling
│   ├── main.jsx              # React entry point
│   └── index.css             # Base CSS reset
│
├── .gitignore                # Git ignore rules
├── package.json              # Dependencies & scripts
├── vite.config.js            # Vite build configuration
├── README.md                 # Project setup instructions
└── CODE_MAP.md               # THIS FILE - navigation guide

```

---

## 🗺️ FILE-BY-FILE BREAKDOWN

### **PUBLIC FILES** (Static Assets)

#### `public/manifest.json`
**Purpose:** PWA configuration for mobile installation  
**Contains:**
- App name: "Turner Quality Tax & Accounting"
- Theme color: #8CB800 (lime green)
- Icons for home screen
- Display mode: standalone

**When to edit:** Adding new icon sizes, changing app name

#### `public/sw.js`
**Purpose:** Service worker for offline functionality  
**Contains:**
- Cache strategy for static assets
- Offline fallback pages
- Network-first for dynamic content

**When to edit:** Changing cache strategy, adding offline pages

#### `public/robots.txt`
**Purpose:** Search engine crawler instructions  
**Contains:**
```
User-agent: *
Allow: /
Disallow: /admin
Disallow: /portal

Sitemap: https://turnerqualitytaxservice.com/sitemap.xml
```

**When to edit:** Adding restricted pages

---

### **COMPONENTS** (Reusable UI)

#### `src/components/Navigation.jsx`
**Purpose:** Top navigation bar with routing  
**Contains:**
- TQ logo (text-based: T white, Q lime)
- Menu links: Home, Services, About, Contact
- Mobile hamburger menu
- Scroll-based styling

**Dependencies:**
- `react-router-dom` (Link, useLocation)
- `Navigation.css`

**Props:** None (standalone component)

**How to modify:**
- Add menu items: Add `<Link to="/new-page">New Page</Link>`
- Change logo: Update `.logo-tq` structure
- Mobile breakpoint: Edit `@media (max-width: 768px)` in CSS

#### `src/components/Footer.jsx`
**Purpose:** Site footer with NUI backlink  
**Contains:**
- TQ logo
- Contact info (phones, email)
- "Powered by New Urban Influence" backlink
- Copyright notice

**Dependencies:** `Footer.css`

**NUI Standard:** MUST include backlink to newurbaninfluence.com

**How to modify:**
- Update contact info: Edit phone/email variables
- Add footer links: Add new column in footer grid

#### `src/components/Hero.jsx`
**Purpose:** Homepage hero section  
**Contains:**
- Background image (Unsplash)
- Headline: "Your Financial Success Is Our Mission"
- CTA buttons
- Stats bar (33 years, 6 professionals, 5000+ clients)

**Props:**
```javascript
{
  title: string,
  subtitle: string,
  ctaText: string,
  ctaLink: string
}
```

**How to modify:**
- Background image: Change `background-image` URL in CSS
- Stats: Edit stats array in component
- CTA: Modify button text/links

#### `src/components/ServiceCard.jsx`
**Purpose:** Reusable service preview card  
**Contains:**
- Service icon (emoji)
- Service title
- Service description
- Hover animations

**Props:**
```javascript
{
  icon: string,        // Emoji or icon
  title: string,       // Service name
  description: string, // Brief description
  link: string         // Route to full service page
}
```

**How to modify:**
- Card styling: Edit ServiceCard.css
- Hover effects: Modify `.service-card:hover` styles

---

### **PAGES** (Routes)

#### `src/pages/Home.jsx`
**Route:** `/`  
**Purpose:** Homepage/landing page  
**Contains:**
- Hero component
- Services preview (6 cards)
- Trust section (33 years, expert team, etc.)
- CTA to Get Started

**Components used:**
- `<Hero />`
- `<ServiceCard />` (x6)

**Data:** Services array defined at top of file

**How to modify:**
- Add section: Insert new JSX between existing sections
- Change services: Edit `services` array
- Reorder sections: Move JSX blocks

#### `src/pages/Services.jsx`
**Route:** `/services`  
**Purpose:** Detailed services listing  
**Contains:**
- Page header
- 6 service sections (full descriptions)
- "What's included" lists
- CTAs to Get Started

**Data:** Extended services array with full descriptions

**How to modify:**
- Add service: Add object to `servicesDetailed` array
- Change descriptions: Edit text in array
- Add "What's included": Add `included: []` array to service object

#### `src/pages/About.jsx`
**Route:** `/about`  
**Purpose:** Company history & team  
**Contains:**
- Company history (founded 1993)
- Clintona Turner bio section
- Team section (6 professionals)
- Values/mission

**How to modify:**
- Add team member: Add to `team` array with { name, role, bio, photo }
- Update history: Edit text in history section
- Add credentials: Add new section with certifications

#### `src/pages/Contact.jsx`
**Route:** `/contact`  
**Purpose:** Contact form & information  
**Contains:**
- Contact info cards (phone, email, address, hours)
- Contact form (name, email, phone, service, message)
- Form submission handler

**Form submission:** Currently `console.log` - needs Supabase/Netlify function

**How to modify:**
- Add form field: Add input with proper label/validation
- Change contact info: Edit `contactInfo` object
- Connect backend: Replace `handleSubmit` with API call

**TODO:** Connect form to Supabase `leads` table

#### `src/pages/GetStarted.jsx`
**Route:** `/get-started`  
**Purpose:** Multi-step intake form  
**Contains:**
- 5-step form wizard
- Progress indicator
- Form validation
- Submission to backend

**Steps:**
1. Contact Info (name, email, phone)
2. Tax Situation (filing status, dependents)
3. Services Needed (checkboxes)
4. Documents (W-2, 1099, prior returns)
5. Schedule (preferred date/time)

**State management:** `useState` for current step + form data

**How to modify:**
- Add step: Increment steps array, add step component
- Add field: Add to form state and corresponding step
- Change validation: Edit validation rules in handleNext

**TODO:** Connect to Supabase `leads` table

---

### **STYLES** (CSS Organization)

#### `src/index.css`
**Purpose:** Global CSS reset  
**Contains:**
- Box-sizing reset
- Margin/padding reset
- Base font family

**When to edit:** Never (foundational reset)

#### `src/styles/global.css`
**Purpose:** CSS variables & global styles  
**Contains:**
```css
:root {
  --lime: #8CB800;
  --lime-dark: #6A8E00;
  --black: #000000;
  --surface: #111111;
  --white: #FFFFFF;
  --muted: #AAAAAA;
}
```

**Font imports:**
- Clash Display (headlines)
- Plus Jakarta Sans (body/UI)

**When to edit:**
- Change colors: Edit CSS variables
- Add fonts: Import in `@import` section
- Global styles: Add body, html, etc.

#### Page-specific CSS files
Each page has its own CSS module:
- `Home.css` - Homepage layouts
- `Services.css` - Service page grids
- `About.css` - About page sections
- `Contact.css` - Contact form styling
- `GetStarted.css` - Multi-step form wizard

**Naming convention:** `.page-name-element`

---

### **UTILITIES** (Helper Functions)

#### `src/utils/sitemap.js`
**Purpose:** Generate sitemap.xml for Google crawlers  
**Contains:**
- URL list builder
- XML generation
- Priority/frequency settings

**Routes included:**
- / (priority: 1.0, daily)
- /services (priority: 0.9, weekly)
- /about (priority: 0.7, monthly)
- /contact (priority: 0.8, weekly)
- /get-started (priority: 0.9, weekly)

**How to use:**
```javascript
import { generateSitemap } from './utils/sitemap'
const xml = generateSitemap()
```

**TODO:** Integrate with build process to generate `public/sitemap.xml`

#### `src/utils/analytics.js`
**Purpose:** GA4 and Meta Pixel tracking  
**Contains:**
- Page view tracking
- Event tracking
- Conversion tracking

**How to use:**
```javascript
import { trackPageView, trackEvent } from './utils/analytics'

// Track page view
trackPageView('/services')

// Track event
trackEvent('form_submit', { form_name: 'contact' })
```

**TODO:** Add GA4_ID and META_PIXEL_ID to env vars

---

### **APP FILES** (Core Setup)

#### `src/main.jsx`
**Purpose:** React entry point  
**Contains:**
- React.StrictMode wrapper
- PWA registration
- Root render

**When to edit:** Adding global providers (context, state management)

#### `src/App.jsx`
**Purpose:** Main app with routing  
**Contains:**
- BrowserRouter setup
- Routes configuration
- Navigation/Footer wrapper

**Routes structure:**
```javascript
<Route path="/" element={<Home />} />
<Route path="/services" element={<Services />} />
<Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
<Route path="/get-started" element={<GetStarted />} />
```

**How to add route:**
1. Create page component in `src/pages/`
2. Import in App.jsx
3. Add `<Route path="/new-page" element={<NewPage />} />`
4. Add link in Navigation.jsx

#### `src/App.css`
**Purpose:** App-level styling  
**Contains:**
- App wrapper styles
- Global layout
- Scroll behavior

---

## 🔄 COMMON TASKS

### Adding a New Page

1. **Create page component:**
```bash
# Create file
touch src/pages/NewPage.jsx
touch src/styles/pages/NewPage.css
```

2. **Write component:**
```jsx
// src/pages/NewPage.jsx
import React from 'react'
import '../styles/pages/NewPage.css'

export default function NewPage() {
  return (
    <div className="new-page">
      <h1>New Page Title</h1>
      {/* Your content */}
    </div>
  )
}
```

3. **Add route in App.jsx:**
```jsx
import NewPage from './pages/NewPage'

<Route path="/new-page" element={<NewPage />} />
```

4. **Add navigation link:**
```jsx
// src/components/Navigation.jsx
<Link to="/new-page">New Page</Link>
```

5. **Update sitemap:**
```javascript
// src/utils/sitemap.js
{ url: '/new-page', priority: 0.8, changefreq: 'weekly' }
```

### Changing Brand Colors

**File:** `src/styles/global.css`

```css
:root {
  --lime: #8CB800;        /* Change primary color */
  --lime-dark: #6A8E00;   /* Change dark variant */
  --black: #000000;       /* Change background */
  --white: #FFFFFF;       /* Change text */
}
```

All components reference these CSS variables, so changes propagate automatically.

### Connecting Contact Form to Supabase

**File:** `src/pages/Contact.jsx`

```javascript
const handleSubmit = async (e) => {
  e.preventDefault()
  
  // Replace console.log with Supabase call
  const { data, error } = await supabase
    .from('leads')
    .insert([{
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      service: formData.service,
      message: formData.message,
      created_at: new Date()
    }])
  
  if (error) console.error('Error:', error)
  else alert('Message sent!')
}
```

### Adding PWA Icons

1. Generate icons (192x192, 512x512) with TQ logo
2. Place in `public/icons/`
3. Update `public/manifest.json`:

```json
"icons": [
  {
    "src": "/icons/icon-192.png",
    "sizes": "192x192",
    "type": "image/png"
  },
  {
    "src": "/icons/icon-512.png",
    "sizes": "512x512",
    "type": "image/png"
  }
]
```

### Mobile Testing

**Local testing:**
```bash
npm run dev -- --host 0.0.0.0
```

Access from phone on same network: `http://[YOUR-IP]:5173`

**PWA testing:**
1. Build: `npm run build`
2. Preview: `npm run preview`
3. Open Chrome DevTools > Application > Manifest
4. Test "Install" prompt

---

## 🚀 DEPLOYMENT

### Build for Production

```bash
npm run build
```

Output: `dist/` folder

### Deploy to Netlify

1. **Connect repo:** Link GitHub repo in Netlify dashboard
2. **Build settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`
3. **Environment variables:**
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

### Domain Setup

1. Point `turnerqualitytaxservice.com` to Netlify
2. DNS: A record → 75.2.60.5
3. DNS: CNAME www → turner-tax-pwa.netlify.app
4. Force HTTPS in Netlify settings

---

## 📊 ANALYTICS

### GA4 Setup

**File:** `src/utils/analytics.js`

Add GA4 ID to `.env`:
```
VITE_GA4_ID=G-XXXXXXXXXX
```

### Meta Pixel Setup

Add Pixel ID to `.env`:
```
VITE_META_PIXEL_ID=123456789
```

---

## 🔧 MAINTENANCE

### Updating Dependencies

```bash
npm update
npm outdated  # Check for major updates
```

### Code Organization Rules

1. **Components** → Reusable UI pieces
2. **Pages** → Route-specific views
3. **Styles** → CSS modules matching components/pages
4. **Utils** → Pure functions, no UI
5. **One component per file**
6. **CSS modules over inline styles**

### Git Workflow

```bash
git add .
git commit -m "feat: add new service page"
git push origin main
```

**Commit prefixes:**
- `feat:` New feature
- `fix:` Bug fix
- `style:` CSS/design changes
- `content:` Text/copy updates
- `refactor:` Code restructuring

---

## 🐛 TROUBLESHOOTING

### Port already in use
```bash
lsof -ti:5173 | xargs kill -9
npm run dev
```

### PWA not installing
- Check manifest.json syntax
- Ensure HTTPS (required for PWA)
- Test in incognito window

### Routes not working after build
- Ensure Netlify `_redirects` file:
```
/*    /index.html   200
```

### Styles not loading
- Check CSS import paths
- Verify file names match imports (case-sensitive)

---

## 📝 TODO LIST

### Phase 1 - MVP
- [ ] Add Clintona Turner headshot to About page
- [ ] Replace emoji icons with custom SVG icons
- [ ] Generate proper PWA icons (192, 512)
- [ ] Connect Contact form to Supabase
- [ ] Connect Get Started form to Supabase
- [ ] Add real phone/email/address to Contact

### Phase 2 - Client Portal
- [ ] Create Login page
- [ ] Set up Supabase Auth
- [ ] Build client dashboard
- [ ] Add document upload

### Phase 3 - Admin
- [ ] Create Admin login
- [ ] Build CRM dashboard
- [ ] Add lead management
- [ ] Staff assignment system

### Phase 4 - Advanced
- [ ] Blog system
- [ ] Online payments
- [ ] Appointment scheduling
- [ ] SMS notifications

---

## 🆘 NEED HELP?

**Common Questions:**

Q: Where do I change the hero background image?  
A: `src/components/Hero.jsx` → `.hero-bg::before` → `background-image` URL

Q: How do I add a new service?  
A: Edit `services` array in `src/pages/Services.jsx`

Q: Where is the logo defined?  
A: Text-based logo in `src/components/Navigation.jsx` → `.logo-tq`

Q: How do I change fonts?  
A: `src/styles/global.css` → `@import` statements + CSS variables

Q: Sitemap not updating?  
A: Run `node src/utils/sitemap.js` to regenerate

**Contact NUI for support:** newurbaninfluence@gmail.com

---

**Last updated:** April 17, 2026  
**Maintained by:** New Urban Influence  
**Client:** Turner Quality Tax & Accounting Services
