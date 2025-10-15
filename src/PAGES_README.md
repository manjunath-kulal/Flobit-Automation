
# Flowbit Multi-Page Application

## Overview
The Flowbit landing page has been extended into a multi-page SaaS website with a custom routing system.

## Pages

### 1. Homepage (`/`)
**Location:** `/pages/HomePage.tsx`
- Hero section with animated headline
- Social proof
- Stats counter
- Features overview
- How it works
- Testimonials
- Use cases
- Integrations
- CTA section

### 2. Features Page (`/features`)
**Location:** `/pages/FeaturesPage.tsx`
- Detailed feature showcase with 6 main features
- Additional features grid (6 more features)
- Feature comparison table
- CTA section

### 3. Pricing Page (`/pricing`)
**Location:** `/pages/PricingPage.tsx`
- 3 pricing tiers (Starter, Professional, Enterprise)
- Monthly/Yearly toggle with 20% savings badge
- Feature comparison per plan
- FAQ section with pricing questions
- CTA section

### 4. Solutions Page (`/solutions`)
**Location:** `/pages/SolutionsPage.tsx`
- Industry-specific solutions (6 industries)
- Popular use cases with stats
- Customer testimonials
- Integration showcase
- CTA section

### 5. FAQ Page (`/faq`)
**Location:** `/pages/FAQPage.tsx`
- 5 categories of FAQs (30+ questions total)
- Accordion-style questions
- Contact support section
- CTA section

## Routing System

### Router Component
**Location:** `/components/Router.tsx`

The routing system uses hash-based navigation (e.g., `#/features`) with:
- Smooth page transitions using Motion
- Automatic scroll to top on navigation
- Animation between route changes

### Navigation

**Header Navigation** (`/components/Header.tsx`)
- Active page highlighting
- Mobile-responsive menu
- Consistent across all pages

**Footer Navigation** (`/components/Footer.tsx`)
- Links to all major pages
- Organized by category (Product, Company, Resources, Legal)

## Adding New Pages

1. **Create page component** in `/pages/` directory
   ```tsx
   export function NewPage() {
     return (
       <div>Your content here</div>
     );
   }
   ```

2. **Add route** in `/App.tsx`
   ```tsx
   import { NewPage } from "./pages/NewPage";
   
   const routes = [
     // ... existing routes
     { path: "/new-page", component: NewPage },
   ];
   ```

3. **Add navigation link** in Header and/or Footer
   ```tsx
   <Link href="/new-page">New Page</Link>
   ```

## Design System

All pages follow the shadcnblocks aesthetic with:
- Consistent spacing and typography
- Motion animations on scroll and interaction
- Magnetic buttons and interactive elements
- Custom cursor effects
- Scroll progress indicator
- Responsive design for mobile and desktop

## Key Components Used

- `MagneticButton` - Interactive buttons with magnetic effect
- `SpotlightCard` - Cards with spotlight hover effect
- `TiltCard` - 3D tilt effect on hover
- `AnimatedText` - Reveal animation for headlines
- `Badge` - Category labels and highlights
- Motion animations - Page transitions and scroll effects

## Future Pages to Build

Based on your original requirements:
- About Us page
- Case Studies page
- Blog listing and post pages
- Contact/Login page
- Privacy Policy page
- 404 Error page

## Technical Notes

- All pages share the same Header and Footer
- ScrollProgress and CustomCursor are persistent across pages
- Each page is independently scrollable
- Navigation maintains state across page changes
- All interactive elements are fully accessible
