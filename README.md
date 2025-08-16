# SkyTravel - Professional Travel Agency Website

A modern, multilingual travel agency website built with React, TypeScript, Tailwind CSS, and Supabase.

## Features

- 🌍 **Multilingual Support**: Portuguese, French, and English
- 🌙 **Dark/Light Theme**: Toggle with localStorage persistence
- ✈️ **Aviation-themed Design**: Clean, modern, conversion-focused
- 📱 **Fully Responsive**: Mobile-first design approach
- 🎨 **Smooth Animations**: Framer Motion micro-interactions
- 🔒 **Supabase Backend**: Database, authentication, and real-time features
- 📋 **Quote System**: Multi-step form for travel requests
- 🎯 **SEO Optimized**: Meta tags, Open Graph, semantic HTML
- ♿ **Accessible**: ARIA labels, focus states, keyboard navigation

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Forms**: React Hook Form + Zod validation
- **Internationalization**: i18next
- **Backend**: Supabase (Database + Auth)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account and project

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd skytravel
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your Supabase credentials:
   ```
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Set up Supabase database**
   
   Run the SQL schema and seed files in your Supabase SQL editor:
   ```bash
   # First run the schema
   supabase/schema.sql
   
   # Then run the seed data
   supabase/seed.sql
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Build for production**
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Card, Modal, etc.)
│   ├── layout/         # Layout components (Navbar, Footer, etc.)
│   ├── home/           # Home page specific components
│   └── quote/          # Quote form components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── lib/                # Utilities and services
│   ├── services/       # Supabase service functions
│   ├── supabase.ts     # Supabase client configuration
│   ├── i18n.ts         # Internationalization setup
│   └── utils.ts        # Utility functions
├── locales/            # Translation files
│   ├── en/
│   ├── pt/
│   └── fr/
└── assets/             # Static assets
```

## Database Schema

The application uses the following main tables:

- **destinations**: Travel packages and routes
- **testimonials**: Customer reviews
- **services**: Available services
- **quotes**: Customer quote requests
- **contact_messages**: Contact form submissions
- **faqs**: Frequently asked questions
- **routes_supported**: Visa requirements by route

## Features Overview

### Pages

1. **Home** (`/`): Hero section, USP cards, featured routes, testimonials
2. **Destinations** (`/destinations`): Filterable destination grid
3. **Services** (`/services`): Service offerings with detailed descriptions
4. **About** (`/about`): Company information, team, certifications
5. **Contact** (`/contact`): Contact form, office information, map
6. **FAQ** (`/faq`): Accordion-style frequently asked questions

### Key Components

- **Quote Modal**: Multi-step form for travel quote requests
- **Theme Toggle**: Dark/light mode switcher
- **Language Switcher**: Portuguese/French/English selector
- **Testimonials Carousel**: Auto-rotating customer reviews
- **Destination Cards**: Interactive travel package displays

### Multilingual Support

The application supports three languages with complete translations:
- **English** (en): Default language
- **Portuguese** (pt): Primary market language
- **French** (fr): Secondary market language

All text content is externalized using i18next with automatic language detection and localStorage persistence.

## Deployment

### Vercel (Recommended)

1. Connect your repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Netlify

1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables in Netlify dashboard

### Manual Deployment

1. Build the project: `npm run build`
2. Upload the `dist` folder to your hosting provider
3. Configure environment variables on your hosting platform

## Environment Variables

Required environment variables:

```bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@skytravel.ao or join our WhatsApp support at +244 900 000 000.