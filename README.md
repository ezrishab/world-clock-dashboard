# 🌍 World Clock Dashboard

A modern, real-time world clock dashboard displaying current times across 34 major cities in 29 countries. Built with React, Next.js, and Tailwind CSS with a premium, Apple/Google-inspired design.

![World Clock Dashboard](https://img.shields.io/badge/React-19.2.4-blue?logo=react)
![Next.js](https://img.shields.io/badge/Next.js-16.2.6-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.0-06B6D4?logo=tailwind-css)

## ✨ Features

### Core Features
- **🕐 Live Digital Clock** - Real-time clock updating every second with 12-hour format
- **🌐 34 Global Cities** - Covering 29 countries across all 6 continents
- **🏳️ Country Flags** - Visual country identification with emoji flags
- **⏰ Timezone Abbreviations** - IST, EST, PST, GMT, JST, CET, and more
- **📅 Date & Day Display** - Full date with day of week and continent info
- **🔌 UTC Offset** - Shows exact UTC offset for each timezone (e.g., UTC +5:30)

### Interactive Features
- **🔍 Smart Search** - Search by country, city, or timezone abbreviation
- **🗺️ Continent Filter** - Quick filter by Africa, Americas, Asia, Europe, Oceania
- **📊 Sorting Options** - Sort by default or by UTC offset
- **❤️ Favorites System** - Save favorite clocks (persistent with localStorage)
- **⏱️ Analog Clock Display** - Toggle optional analog clock representation
- **🌙 Dark Mode** - Full dark theme support with smooth transitions

### Design & UX
- **💎 Modern UI** - Premium glassmorphism and minimalist design
- **📱 Fully Responsive** - Optimized for mobile, tablet, and desktop
- **✨ Smooth Animations** - Elegant transitions and fade-in effects
- **🎨 Beautiful Typography** - Professional font hierarchy and spacing
- **🔄 Live Updates** - Clock times update in real-time
- **💾 Persistent Storage** - Favorites saved locally

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (LTS recommended)
- npm or yarn

### Installation

```bash
# Navigate to the project directory
cd world-clock-dashboard

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at **http://localhost:3000**

## 📁 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles and animations
│   └── favicon.ico
├── components/
│   ├── Dashboard.tsx       # Main dashboard component
│   ├── ClockCard.tsx       # Individual clock card with analog option
│   ├── SearchBar.tsx       # Search functionality
│   ├── FilterBar.tsx       # Continent & sort filters
│   └── ThemeToggle.tsx     # Dark mode toggle
└── lib/
    ├── timeData.ts        # Timezone and city data
    └── timeUtils.ts       # Time calculation utilities
```

## 🎯 Key Technologies

| Technology | Purpose |
|------------|---------|
| **React 19** | UI framework with hooks |
| **Next.js 16** | Server-side rendering & optimization |
| **TypeScript** | Type-safe development |
| **Tailwind CSS 4** | Utility-first styling |
| **Lucide Icons** | Beautiful, consistent icons |
| **JavaScript Intl API** | Native timezone handling |

## 🎨 Supported Timezones

The dashboard includes 34 major cities across:
- **Asia** - India (IST), Japan (JST), China (CST), Thailand (ICT), Singapore (SGT), South Korea (KST), UAE (GST), Saudi Arabia (AST)
- **Europe** - UK (GMT), France (CET), Germany (CET), Italy (CET), Spain (CET), Netherlands (CET), Switzerland (CET), Russia (MSK)
- **Americas** - USA (EST/CST/MST/PST), Canada (EST/PST), Mexico (CST), Brazil (BRT), Argentina (ART)
- **Africa** - Egypt (EET), South Africa (SAST), Nigeria (WAT), Kenya (EAT), Ethiopia (EAT)
- **Oceania** - Australia (AEDT), New Zealand (NZDT), Fiji (FJT)

## 🔧 Usage Guide

### Searching
- Click the search bar and type any country, city, or timezone
- Results filter in real-time as you type
- Click the X button to clear the search

### Filtering by Continent
- Click any continent button (All, Africa, Americas, Asia, Europe, Oceania)
- Only clocks from selected continent will display
- Combine with search for advanced filtering

### Sorting Options
- **Default** - Organized by continent
- **Sort by UTC** - Ordered from UTC-8 to UTC+13

### Adding Favorites
- Click the heart icon on any clock card
- Filled red heart indicates a favorite
- Favorites are saved automatically
- View only favorites by clicking the "Favorites (n)" button

### Analog Clock Display
- Click "Analog OFF/ON" button to toggle
- Shows analog representation on each clock card
- Helpful for quick visual reference

### Dark Mode
- Click the moon/sun icon in the top-right
- Theme preference is saved to localStorage
- Smooth transition between light and dark modes

## 📱 Responsive Design

The dashboard is optimized for all screen sizes:
- **Mobile** (320px+) - Single column layout, stacked filters
- **Tablet** (768px+) - Two-column grid layout
- **Desktop** (1024px+) - Three-column grid with side-by-side filters

## 🎨 Customization

### Adding New Cities

Edit `src/lib/timeData.ts` and add to the `CLOCKS_DATA` array:

```typescript
{
  id: "35",
  country: "Singapore",
  city: "Singapore",
  timezone: "SGT",
  flag: "🇸🇬",
  utcOffset: "UTC +8:00",
  continent: "Asia",
}
```

### Changing Colors

Update Tailwind CSS classes in components or modify `tailwind.config.ts`:

```typescript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      // ...
    }
  }
}
```

## 🚀 Production Build

```bash
# Build the production version
npm run build

# Start production server
npm start
```

## 📊 Performance

- **Optimized Bundle** - Tree-shaking and code splitting enabled
- **Image Optimization** - Next.js automatic image optimization
- **CSS Purging** - Tailwind removes unused styles
- **Real-time Updates** - Efficient interval-based time updates
- **Minimal Re-renders** - React hooks optimize component updates

## 🌐 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 License

MIT - Feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

---

**Built with ❤️ for global time tracking**
