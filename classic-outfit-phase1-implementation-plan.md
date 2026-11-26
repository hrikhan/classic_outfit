# CLASSIC OUTFIT — Phase 1 Frontend Implementation Plan

## Project Goal
Build a modern, mobile-first, responsive clothing e-commerce frontend for **CLASSIC OUTFIT** using React + TypeScript. Phase 1 uses dummy data only. No backend, admin panel, authentication, payment gateway, or database.

## Brand Information
- Website Name: CLASSIC OUTFIT
- Location: Nagurpur, Tangail, Bangladesh
- WhatsApp: 01779799197
- Priority: Ladies products first
- Product Focus:
  - Three Piece
  - One Piece
  - Salwar Kameez
  - Kurti
  - Saree
  - Ladies Casual Wear
  - Men's Lungi
  - Men's Shirts
  - Men's Formal Pants

## Recommended Stack
- Vite
- React
- TypeScript
- Tailwind CSS
- React Router
- Lucide React
- Swiper
- React Helmet Async (optional for metadata)
- ESLint + Prettier

## Architecture
src/
  assets/
  components/
    common/
    layout/
    home/
    product/
  data/
  pages/
  routes/
  types/
  utils/
  hooks/
  constants/

## Core Reusable Components
- AnnouncementBar
- Header
- DesktopNavigation
- MobileNavigation
- SearchBar
- HeroBanner
- CategoryCard
- CategoryScroller
- SectionHeader
- ProductCard
- ProductGrid
- PromoBanner
- FeatureCard
- WhatsAppFloatingButton
- Footer
- Breadcrumb
- ProductGallery
- ProductInfo
- SizeSelector
- ColorSelector
- QuantitySelector
- WhatsAppOrderButton
- RelatedProducts

## Responsive Rules
### Mobile First
- Base layout for 320px+
- 2 product cards per row on standard phones
- 1 column only where content requires it
- Horizontal scroll for category chips/cards
- Collapsible hamburger navigation
- Full-width CTAs
- Minimum comfortable tap target around 44px

### Suggested Breakpoints
- sm: 640px
- md: 768px
- lg: 1024px
- xl: 1280px
- 2xl: 1536px

### Product Grid
- Mobile: 2 columns
- Tablet: 3 columns
- Desktop: 4 columns
- Large desktop: 4–5 columns only if cards remain readable

## Visual Direction
- Premium, clean, Bangladeshi fashion storefront
- Ladies fashion gets strongest visual priority
- Avoid excessive gradients, neon colors, heavy shadows, and oversized cards
- Product photography should dominate the page

### Suggested Palette
- Primary: #111111
- Background: #FFFFFF
- Surface: #F7F5F2
- Accent: #8B3A4A
- Accent Soft: #F5E8EA
- Muted Text: #6B7280
- Border: #E5E7EB

### Typography
- Heading: Playfair Display or DM Serif Display
- Body/UI: Inter or Manrope

## Home Page Order
1. Announcement bar
2. Header / navigation
3. Hero section focused on Ladies Collection
4. Shop by Category
5. Ladies New Arrivals
6. Three Piece Collection
7. Promotional banner
8. One Piece / Kurti collection
9. Men's essentials
10. Best Sellers
11. Why Shop With Us
12. WhatsApp ordering section
13. Customer review placeholders
14. Location/contact block
15. Footer
16. Floating WhatsApp support button

## Dummy Product Categories
### Ladies
- Three Piece
- One Piece
- Salwar Kameez
- Kurti
- Saree
- Casual Wear

### Men
- Lungi
- Shirt
- Formal Pant

## Dummy Product Data Shape
```ts
export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  gender: "women" | "men";
  price: number;
  oldPrice?: number;
  image: string;
  images: string[];
  description: string;
  sizes?: string[];
  colors?: string[];
  featured?: boolean;
  bestSeller?: boolean;
  inStock: boolean;
}
```

## WhatsApp Ordering
Use Bangladesh number in international format:
- Display: 01779799197
- Link number: 8801779799197
- Hridoykhane.cse.cu@gmail.com

Generate a prefilled message with:
- Product name
- Selected size
- Selected color
- Quantity
- Price
- Product page URL
- Customer note placeholder

Example format:
Hi CLASSIC OUTFIT,
I want to order:
Product: Premium Cotton Three Piece
Size: L
Color: Maroon
Quantity: 1
Price: ৳2,450
Product Link: [current URL]

## Phase 1 Pages
- /
- /products
- /category/:slug
- /product/:slug
- /about
- /contact

## Phase 1 Exclusions
Do not build:
- Backend
- Database
- Admin Panel
- Login/Register
- Payment gateway
- Real inventory
- Real order persistence
- Checkout backend
- User accounts

## Future API Readiness
All UI should read product data through a small data/service layer so dummy data can later be replaced by REST API calls without rewriting components.

Example:
```ts
getProducts()
getProductBySlug()
getProductsByCategory()
getFeaturedProducts()
```

## Implementation Sequence
1. Initialize project
2. Configure Tailwind
3. Configure aliases
4. Create folder structure
5. Create global theme tokens
6. Add types
7. Add dummy product/category data
8. Create layout components
9. Create responsive header
10. Create mobile menu
11. Create hero banner
12. Create categories
13. Create reusable product card
14. Create product grid
15. Add Ladies New Arrivals
16. Add Three Piece section
17. Add promotional banner
18. Add Men's collection
19. Add feature/service section
20. Add WhatsApp floating support
21. Create product listing page
22. Create product details page
23. Add product gallery
24. Add selectors
25. Add WhatsApp order generation
26. Add related products
27. Add footer/contact section
28. Test 320/375/430/768/1024/1440 widths
29. Fix accessibility and overflow
30. Run final lint/build test

## Acceptance Checklist
- No horizontal overflow
- Works from 320px to large desktop
- Mobile navigation works
- Product cards reusable
- Product details route works
- WhatsApp link uses selected product data
- Ladies products appear before men's products
- Location is visible
- Number is visible
- Dummy data is isolated from components
- `npm run build` succeeds
