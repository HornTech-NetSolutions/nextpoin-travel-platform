# Nextpoint Travel & Logistics Platform

A modern, multilingual travel and logistics management platform built with Next.js, TypeScript, and Tailwind CSS.

## Features

### 🌍 Multilingual Support
- **Somali** (Soomaali)
- **English** 
- **Arabic** (العربية)
- RTL support for Arabic
- Easy language switching with flag indicators

### 👥 Dual Portal System

#### Customer Portal
- **Flight Booking**: Search and book flights to any destination
- **Hotel Reservations**: Find and book accommodations
- **Transfers & Transport**: Airport meet & greet, transfers
- **Tour Packages**: Multi-country tours and honeymoon packages
- **Visa Services**: Visa processing and immigration support
- **Cargo & Logistics**: Track shipments and logistics services
- **Rentals**: Rent homes, cars, and properties
- **Dashboard**: View bookings, upcoming trips, and loyalty points

#### Admin/Staff Portal
- **Customer Management**: View and manage customer accounts
- **Service Management**: Manage flights, hotels, transfers, visas, cargo, rentals
- **Analytics Dashboard**: Revenue tracking, booking analytics, performance metrics
- **Reports**: Generate comprehensive business reports
- **Task Management**: Handle pending requests and complaints

### 🎨 Design Features
- **Somali-inspired Theme**: Blue and white color palette with subtle star motifs
- **Premium Travel-Tech Look**: Clean, professional design
- **Mobile-First Responsive**: Consistent experience across all devices
- **Smooth Animations**: Framer Motion powered micro-interactions
- **Accessible Typography**: Easy-to-read fonts with proper contrast

### 🚀 Technical Features
- **Next.js 14**: Latest React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations and transitions
- **Responsive Design**: Mobile-first approach
- **Modern UI Components**: Reusable, accessible components

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nextpoin-travel-platform
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── admin/             # Admin portal pages
│   │   ├── dashboard/     # Admin dashboard
│   │   ├── customers/     # Customer management
│   │   └── analytics/     # Analytics dashboard
│   ├── customer/          # Customer portal pages
│   │   ├── dashboard/     # Customer dashboard
│   │   └── flights/       # Flight booking
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Landing/login page
├── components/            # Reusable components
│   ├── Navigation.tsx     # Main navigation
│   ├── ServiceCard.tsx    # Service display cards
│   ├── LoginForm.tsx      # Login form component
│   ├── LanguageToggle.tsx # Language switcher
│   └── AdminStatsCard.tsx # Admin statistics cards
├── contexts/              # React contexts
│   └── LanguageContext.tsx # Language management
├── public/                # Static assets
└── styles/                # Additional styles
```

## Key Components

### LanguageContext
Manages multilingual functionality with:
- Language state management
- Translation function (t)
- RTL support for Arabic
- Local storage persistence

### Navigation
Responsive navigation component with:
- Desktop sidebar navigation
- Mobile hamburger menu
- User type specific menu items
- Active state management

### ServiceCard
Reusable service display cards with:
- Icon and color customization
- Hover animations
- Consistent styling
- Link integration

## Styling

The project uses Tailwind CSS with custom configuration:
- **Somali-inspired colors**: Blue and white palette
- **Custom animations**: Fade, slide, and bounce effects
- **Responsive breakpoints**: Mobile-first design
- **Custom components**: Glass effects, gradients, star patterns

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team.

---

Built with hardwork for the Somali travel community
