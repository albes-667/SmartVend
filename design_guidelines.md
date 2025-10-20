# Design Guidelines: Vending Machine Health & Drink App

## Design Approach

**Hybrid Approach**: Material Design foundation with inspiration from leading fitness and food ordering apps (MyFitnessPal, Strava, Uber Eats, Apple Health)

**Core Principles**:
- Mobile-first optimization for on-the-go vending machine interactions
- Quick-access purchasing with minimal friction
- Clear product visualization with nutritional transparency
- Health data integration presented as actionable insights
- Gamification elements to encourage healthy choices

---

## Color Palette

### Primary Colors
- **Brand Primary**: 156 75% 45% (vibrant teal - energy and health)
- **Brand Secondary**: 260 60% 50% (deep purple - premium sports nutrition)

### Functional Colors
- **Success**: 142 70% 45% (health achievements, completed orders)
- **Warning**: 38 92% 50% (dietary alerts, supplement cautions)
- **Error**: 0 65% 50% (validation, restrictions)
- **Info**: 210 80% 55% (health tips, recommendations)

### Neutrals (Dark Mode Primary)
- **Background**: 220 15% 10%
- **Surface**: 220 12% 14%
- **Surface Elevated**: 220 10% 18%
- **Text Primary**: 0 0% 95%
- **Text Secondary**: 0 0% 70%
- **Border**: 220 10% 25%

### Light Mode (Secondary)
- **Background**: 0 0% 98%
- **Surface**: 0 0% 100%
- **Text Primary**: 220 15% 15%
- **Text Secondary**: 220 10% 45%

---

## Typography

**Font Families**:
- **Primary (UI)**: Inter (via Google Fonts) - clean, modern, excellent readability
- **Accent (Headers)**: Outfit (via Google Fonts) - bold, sporty personality
- **Data/Numbers**: JetBrains Mono (for nutritional info, health metrics)

**Type Scale**:
- **Hero/Display**: text-5xl font-bold (Outfit)
- **H1**: text-4xl font-bold (Outfit)
- **H2**: text-3xl font-semibold (Outfit)
- **H3**: text-2xl font-semibold (Inter)
- **Body Large**: text-lg font-normal (Inter)
- **Body**: text-base font-normal (Inter)
- **Small/Meta**: text-sm font-medium (Inter)
- **Micro**: text-xs font-medium (Inter)
- **Stats/Metrics**: text-2xl font-mono font-bold (JetBrains Mono)

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 8, 12, 16 consistently
- **Micro spacing**: p-2, gap-2
- **Component padding**: p-4, p-8
- **Section spacing**: py-12, py-16
- **Major breaks**: mb-16, mt-20

**Grid System**:
- Mobile: Single column, max-w-sm mx-auto
- Tablet: 2-column grids for product cards
- Desktop: 3-4 column grids for drink menu, max-w-7xl container

**Container Strategy**:
- Full-width app shell with sticky header/bottom nav
- Content sections: max-w-6xl mx-auto px-4
- Product grids: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

---

## Component Library

### Navigation
**Bottom Tab Bar** (Mobile Primary):
- Fixed bottom navigation with 5 tabs: Home, Custom Builder, Orders, Health, Profile
- Icons from Heroicons (home, beaker, shopping-bag, chart-bar, user-circle)
- Active state: brand primary color with subtle pill background
- Inactive: text-secondary with alpha

**Top App Bar**:
- Sticky header with logo, cart icon (with badge), and menu
- Transparent on scroll with backdrop blur
- Height: h-16

### Product Cards
**Drink Card (Menu)**:
- Rounded-xl cards with soft shadow
- Product image (aspect-ratio-square, rounded-t-xl)
- Gradient overlay on image bottom for readability
- Title, supplement badges, price prominent
- Quick "Add to Cart" CTA button
- Nutritional info expandable accordion

**Ingredient Card (Builder)**:
- Compact horizontal cards with checkbox/radio selection
- Small icon or color indicator for ingredient type
- Name, calories, serving size inline
- Selected state: border-2 border-primary with subtle glow

### Forms & Inputs
**Text Inputs**:
- Dark mode: bg-surface-elevated, border-border, rounded-lg, px-4 py-3
- Focus: ring-2 ring-primary
- Labels: text-sm font-medium mb-2 above input

**Buttons**:
- **Primary CTA**: bg-gradient-to-r from-primary to-secondary, text-white, rounded-lg, px-6 py-3, font-semibold
- **Secondary**: border-2 border-primary, text-primary, bg-transparent, hover glow effect
- **Ghost**: text-primary, no border, hover bg-surface-elevated

### Data Displays
**Health Stats Dashboard**:
- Large metric cards with icon, label, value (JetBrains Mono)
- Trend indicators (arrows, mini sparklines)
- Source badge (Garmin/Whoop/Samsung Ring logo)
- Grid layout: grid-cols-2 gap-4 on mobile

**Recommendation Cards**:
- Full-width cards with left accent border (4px, gradient)
- AI icon indicator
- Drink name, reason for recommendation, CTA
- Dismiss/Save actions

### Custom Drink Builder
**Ingredient Selection Interface**:
- Category tabs (Base, Protein, Supplements, Flavors, Boosters)
- Searchable ingredient list with filters
- Live preview panel showing selected items, total calories, macros
- Visual representation of drink "building" (layered glass illustration)
- Price calculator updating in real-time

### Shopping Cart & Checkout
**Cart Summary**:
- Slide-out drawer from right
- Item list with quantity steppers, remove option
- Subtotal, tax, total with clear typography hierarchy
- "Send to Machine" CTA (location selector if multiple machines)
- Order number generation and QR code display

### Profile & Settings
**User Profile Section**:
- Avatar/photo upload area
- Health stats summary cards
- Dietary preferences tags (vegan, keto, allergen-free, etc.)
- Connected devices status indicators
- Purchase history list with reorder quick action

---

## Images

**Hero Image**: Yes - Landing/Home screen
- Full-width gradient background (teal to purple) with modern vending machine 3D render or photo
- Overlay with frosted glass effect (backdrop-blur-md)
- CTA buttons with blurred backgrounds

**Product Images**:
- High-quality drink product photography on clean backgrounds
- Consistent lighting and styling across all products
- Square aspect ratio for grid consistency

**Health Integration Visuals**:
- Device connection illustrations (Garmin/Whoop/Samsung Ring icons)
- Abstract health data visualizations (charts, graphs in brand colors)

**Custom Builder**:
- Illustrated layered glass showing selected ingredients building up
- Ingredient icons (simple, colorful, consistent style)

---

## Animations

**Minimal Motion**:
- Smooth page transitions (slide, fade) at 200-300ms
- Micro-interactions: button press (scale 0.98), checkbox check, toggle switch
- Loading states: subtle skeleton screens, not spinners
- Cart add: brief scale pulse on cart icon with count increment
- No decorative or distracting animations

**Key Interactions**:
- Ingredient selection: smooth checkbox check with subtle bounce
- Drink builder preview: fade in layers as ingredients added
- Recommendation cards: gentle slide-up appearance

---

## Special Features

**Health Integration UI**:
- Connection status badges with color coding (green=connected, gray=disconnected)
- Sync indicators with last update timestamp
- Data permission explanations before connection
- Beautiful empty states encouraging device connection

**Personalization Engine Display**:
- "Recommended for You" section on home with AI badge
- Explanation tooltips for why drinks are recommended
- Filter by dietary goals (energy, recovery, hydration, weight loss)

**Accessibility**:
- High contrast mode toggle
- Large touch targets (min 44x44px)
- Screen reader optimized labels
- Reduced motion respect

---

**Design Philosophy**: Create a premium, trustworthy health-tech experience that makes vending machine purchases feel modern, personalized, and aligned with fitness goals. Balance quick-access utility with rich personalization features.