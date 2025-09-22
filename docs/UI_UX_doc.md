# UI/UX Documentation - Cri-Car Auto

## Design System Specifications

### Color Palette
**Primary Colors:**
- Primary Blue: `#2563eb` (Blue-600)
- Primary Dark: `#1d4ed8` (Blue-700)
- Primary Light: `#3b82f6` (Blue-500)

**Secondary Colors:**
- Secondary Gray: `#6b7280` (Gray-500)
- Secondary Light: `#9ca3af` (Gray-400)
- Secondary Dark: `#374151` (Gray-700)

**Accent Colors:**
- Success Green: `#10b981` (Emerald-500)
- Warning Orange: `#f59e0b` (Amber-500)
- Error Red: `#ef4444` (Red-500)

**Neutral Colors:**
- White: `#ffffff`
- Light Gray: `#f9fafb` (Gray-50)
- Medium Gray: `#e5e7eb` (Gray-200)
- Dark Gray: `#111827` (Gray-900)

### Typography
**Font Family:**
- Primary: Inter (Google Fonts)
- Secondary: System fonts fallback

**Font Sizes:**
- Heading 1: `text-4xl` (36px)
- Heading 2: `text-3xl` (30px)
- Heading 3: `text-2xl` (24px)
- Heading 4: `text-xl` (20px)
- Body Large: `text-lg` (18px)
- Body: `text-base` (16px)
- Body Small: `text-sm` (14px)
- Caption: `text-xs` (12px)

**Font Weights:**
- Light: `font-light` (300)
- Regular: `font-normal` (400)
- Medium: `font-medium` (500)
- Semibold: `font-semibold` (600)
- Bold: `font-bold` (700)

### Spacing System
Based on Tailwind CSS spacing scale:
- XS: `space-1` (4px)
- S: `space-2` (8px)
- M: `space-4` (16px)
- L: `space-6` (24px)
- XL: `space-8` (32px)
- 2XL: `space-12` (48px)
- 3XL: `space-16` (64px)

### Border Radius
- Small: `rounded-sm` (2px)
- Medium: `rounded-md` (6px)
- Large: `rounded-lg` (8px)
- XL: `rounded-xl` (12px)
- Full: `rounded-full` (9999px)

## UI Component Guidelines

### Button Components
```typescript
// Primary Button
<Button variant="primary" size="md">
  Primary Action
</Button>

// Secondary Button
<Button variant="secondary" size="md">
  Secondary Action
</Button>

// Outline Button
<Button variant="outline" size="md">
  Outline Action
</Button>
```

**Button Variants:**
- Primary: Blue background, white text
- Secondary: Gray background, dark text
- Outline: Transparent background, blue border and text
- Ghost: Transparent background, gray text

**Button Sizes:**
- Small: `px-3 py-1.5 text-sm`
- Medium: `px-4 py-2 text-base`
- Large: `px-6 py-3 text-lg`

### Card Components
```typescript
// Car Card
<CarCard
  car={carData}
  variant="grid" // or "list"
  showPrice={true}
  showActions={true}
/>
```

**Card Variants:**
- Grid: Square aspect ratio, compact layout
- List: Horizontal layout, more details
- Detail: Full-width, comprehensive information

### Form Components
```typescript
// Input Field
<Input
  label="Email"
  type="email"
  placeholder="Enter your email"
  error={errorMessage}
  required={true}
/>

// Select Field
<Select
  label="Brand"
  options={brandOptions}
  value={selectedBrand}
  onChange={handleBrandChange}
/>
```

### Filter Components
```typescript
// Filter Panel
<FilterPanel
  filters={filterConfig}
  activeFilters={activeFilters}
  onFilterChange={handleFilterChange}
  onClearFilters={handleClearFilters}
/>
```

## User Experience Flow Diagrams

### Main User Journeys

#### 1. Car Browsing Journey
```
Home Page → Car Catalog → Filter/Search → Car Detail → Contact Form
```

#### 2. Content Discovery Journey
```
Home Page → Blog Section → Article Detail → Related Articles
```

#### 3. Contact Journey
```
Any Page → Contact Page → Contact Form → Form Submission → Thank You Page
```

### Page-Specific UX Guidelines

#### Home Page
- **Hero Section**: Large carousel with featured vehicles
- **Quick Search**: Prominent search bar with basic filters
- **Featured Cars**: Grid of 6-8 featured vehicles
- **About Section**: Brief company introduction
- **Contact CTA**: Clear call-to-action for contact

#### Car Catalog Page
- **Filter Sidebar**: Left-side filter panel with all options
- **Search Bar**: Top search with autocomplete
- **Sort Options**: Price, date, mileage sorting
- **Grid/List Toggle**: View options for users
- **Pagination**: Load more or traditional pagination

#### Car Detail Page
- **Image Gallery**: Large main image with thumbnails
- **Car Information**: Comprehensive specs table
- **Price Display**: Prominent pricing with financing options
- **Contact Actions**: Phone, email, WhatsApp buttons
- **Similar Cars**: Recommendations at bottom

## Responsive Design Requirements

### Breakpoints
- Mobile: `max-width: 640px`
- Tablet: `min-width: 641px` and `max-width: 1024px`
- Desktop: `min-width: 1025px`

### Mobile-First Approach
- Start with mobile layout
- Progressive enhancement for larger screens
- Touch-friendly interface elements
- Optimized images for mobile

### Responsive Components
```typescript
// Responsive Grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {cars.map(car => <CarCard key={car.id} car={car} />)}
</div>

// Responsive Navigation
<nav className="hidden md:flex lg:flex">
  {/* Desktop navigation */}
</nav>
<button className="md:hidden">
  {/* Mobile menu button */}
</button>
```

## Accessibility Standards

### WCAG 2.1 AA Compliance
- **Color Contrast**: Minimum 4.5:1 ratio for normal text
- **Keyboard Navigation**: Full keyboard accessibility
- **Screen Reader Support**: Proper ARIA labels and roles
- **Focus Indicators**: Clear focus states for all interactive elements

### Accessibility Features
```typescript
// Accessible Button
<button
  aria-label="Search cars"
  aria-describedby="search-description"
  className="focus:ring-2 focus:ring-blue-500 focus:outline-none"
>
  Search
</button>

// Accessible Form
<form role="search" aria-label="Car search form">
  <label htmlFor="search-input">Search cars</label>
  <input
    id="search-input"
    type="search"
    aria-describedby="search-help"
  />
  <div id="search-help">Enter brand, model, or keywords</div>
</form>
```

## Style Guide and Branding

### Logo Usage
- **Primary Logo**: Full color on light backgrounds
- **Secondary Logo**: White version for dark backgrounds
- **Minimum Size**: 120px width for digital use
- **Clear Space**: Equal to logo height on all sides

### Image Guidelines
- **Car Photos**: 16:9 aspect ratio, minimum 1200px width
- **Gallery Images**: 4:3 aspect ratio for consistency
- **Optimization**: WebP format with JPEG fallback
- **Lazy Loading**: Implemented for performance

### Content Guidelines
- **Tone**: Professional, trustworthy, approachable
- **Language**: Italian (primary), English (secondary)
- **Writing Style**: Clear, concise, benefit-focused
- **Call-to-Actions**: Action-oriented, specific

## Component Library Organization

### Atomic Design Structure
```
atoms/
├── Button/
├── Input/
├── Typography/
└── Icons/

molecules/
├── SearchBar/
├── FilterGroup/
├── CarCard/
└── ContactForm/

organisms/
├── Header/
├── Footer/
├── CarGrid/
└── FilterPanel/

templates/
├── HomePage/
├── CatalogPage/
├── DetailPage/
└── ContactPage/
```

### Component Documentation
Each component should include:
- **Props Interface**: TypeScript interface
- **Usage Examples**: Code snippets
- **Variants**: Different states and styles
- **Accessibility**: ARIA attributes and keyboard support
- **Responsive Behavior**: Mobile/desktop differences

## User Journey Maps

### Primary User Personas

#### 1. Car Buyer (Primary)
- **Goals**: Find specific car, compare options, contact seller
- **Pain Points**: Too many options, unclear pricing, slow website
- **Journey**: Search → Filter → Compare → Contact

#### 2. Casual Browser (Secondary)
- **Goals**: Explore inventory, learn about company
- **Pain Points**: Unclear navigation, poor mobile experience
- **Journey**: Browse → Learn → Bookmark

#### 3. Returning Customer (Tertiary)
- **Goals**: Check new inventory, contact for service
- **Pain Points**: Hard to find contact info, no saved preferences
- **Journey**: Return → Browse → Contact

### Journey Optimization
- **Reduced Friction**: Minimize clicks to contact
- **Clear CTAs**: Prominent contact buttons
- **Progressive Disclosure**: Show essential info first
- **Personalization**: Remember user preferences

## Design Tool Integration

### Figma Integration
- **Design System**: Shared component library
- **Prototypes**: Interactive user flows
- **Developer Handoff**: Automatic code generation
- **Version Control**: Design version tracking

### Design Tokens
```json
{
  "colors": {
    "primary": {
      "500": "#2563eb",
      "600": "#1d4ed8",
      "700": "#1e40af"
    }
  },
  "typography": {
    "heading": {
      "fontFamily": "Inter",
      "fontWeight": "600"
    }
  },
  "spacing": {
    "xs": "4px",
    "sm": "8px",
    "md": "16px"
  }
}
```

### Development Workflow
1. **Design**: Create in Figma
2. **Review**: Stakeholder approval
3. **Handoff**: Export assets and specs
4. **Implementation**: Code components
5. **Testing**: Cross-browser and device testing
6. **Deployment**: Production release

## Performance Guidelines

### Image Optimization
- **WebP Format**: Primary format with fallbacks
- **Responsive Images**: Multiple sizes for different devices
- **Lazy Loading**: Intersection Observer API
- **CDN Delivery**: Fast global distribution

### Code Optimization
- **Bundle Splitting**: Separate vendor and app code
- **Tree Shaking**: Remove unused code
- **Minification**: Compress production code
- **Caching**: Browser and CDN caching strategies

### Core Web Vitals
- **LCP**: < 2.5 seconds (Largest Contentful Paint)
- **FID**: < 100ms (First Input Delay)
- **CLS**: < 0.1 (Cumulative Layout Shift)

This comprehensive UI/UX documentation ensures consistent design implementation and optimal user experience across the Cri-Car Auto platform. 