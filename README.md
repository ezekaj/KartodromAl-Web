# 🏎️ Kartodrom Albania Website

A high-performance, multilingual website for Kartodrom Albania built with Next.js 14, TypeScript, and TailwindCSS. Features a racing-themed neon design, PWA capabilities, and social media integrations.

## ✨ Features

- **🌍 Multilingual**: Albanian (sq) and English (en) support
- **🎨 Racing Theme**: Neon lime/cyan colors with Orbitron font
- **📱 PWA Ready**: Installable with offline support
- **🚀 Performance**: Lighthouse score ≥95 on mobile
- **📸 Social Integration**: Instagram feed & Facebook events
- **📊 Live Telemetry**: Real-time racing data dashboard
- **🌙 Dark/Light Mode**: Theme toggle support
- **📱 Responsive**: Mobile-first design

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. Clone the repository:
```bash
git clone https://github.com/ezekaj/KartodromAl-Web.git
cd KartodromAl-Web
```

2. Install dependencies:
```bash
npm install
```

3. Copy environment variables:
```bash
cp .env.example .env.local
```

4. Configure environment variables (see below)

5. Run development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

## 🔑 Environment Variables

Create a `.env.local` file with the following variables:

### Required Variables

```env
# Instagram Basic Display API
IG_TOKEN=your_instagram_access_token
IG_USER_ID=your_instagram_user_id

# Facebook Graph API  
FB_TOKEN=your_facebook_access_token
FB_PAGE_ID=your_facebook_page_id

# Google Sheets API
GOOGLE_SHEET_ID=your_google_sheet_id
GOOGLE_API_KEY=your_google_api_key
```

### Optional Variables

```env
# Contact Form Email
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

# Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

## 📂 Project Structure

```
kartodrom-albania/
├── app/
│   ├── [lang]/          # Internationalized routes
│   │   ├── page.tsx      # Homepage
│   │   ├── rezervo/      # Booking page
│   │   ├── cmimet/       # Pricing page
│   │   ├── galeria/      # Gallery page
│   │   ├── rreth-nesh/   # About page
│   │   └── kontakt/      # Contact page
│   ├── api/              # API routes
│   │   ├── prices/       # Pricing from Google Sheets
│   │   ├── instagram/    # Instagram feed
│   │   ├── laps/         # Telemetry data
│   │   └── manifest/     # Dynamic PWA manifest
│   └── globals.css       # Global styles
├── components/
│   ├── ui/               # UI components
│   ├── layout/           # Layout components
│   └── sections/         # Page sections
├── public/
│   ├── docs/             # PDF documents
│   ├── videos/           # Video assets
│   └── manifest.json     # PWA manifest
└── locales/              # Translation files
    ├── sq/               # Albanian
    └── en/               # English
```

## 🛠️ Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint
npm run type-check   # TypeScript checking
npm run format       # Format with Prettier

# Analysis
npm run analyze      # Bundle size analysis
npm run lighthouse   # Performance audit
```

## 📱 PWA Features

The website is a Progressive Web App with:

- **Installable**: Add to home screen on mobile/desktop
- **Offline Support**: Service worker caching
- **App Shortcuts**: Quick access to booking & pricing
- **Push Notifications**: (optional) Event reminders
- **Background Sync**: Form submissions when offline

## 🎨 Design System

### Colors
- **Background**: `#0A0A0A` (day) / `#000000` (night)
- **Primary**: Neon Lime `#39FF14`
- **Secondary**: Neon Cyan `#00E5FF`
- **Text**: White/Gray scale

### Typography
- **Font**: Orbitron (Google Fonts)
- **Sizes**: 8pt grid system
- **Weights**: 400, 600, 700, 900

### Components
- **NeonButton**: Glowing button with hover effects
- **LangToggle**: Language switcher
- **InstagramFeed**: Social media gallery
- **LiveTelemetry**: Racing dashboard

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Add environment variables
4. Deploy

```bash
vercel --prod
```

### Docker

```bash
docker build -t kartodrom-albania .
docker run -p 3000:3000 kartodrom-albania
```

### Traditional Hosting

```bash
npm run build
npm run start
```

## 📊 Performance

Target metrics (Lighthouse):
- **Performance**: ≥95
- **Accessibility**: ≥95
- **Best Practices**: ≥95
- **SEO**: ≥95
- **PWA**: 100

## 🔧 API Integrations

### Instagram Basic Display API
1. Create Facebook App
2. Add Instagram Basic Display product
3. Generate long-lived access token
4. Add token to `.env.local`

### Facebook Graph API
1. Create Facebook App
2. Get Page Access Token
3. Add permissions for Events API
4. Add token to `.env.local`

### Google Sheets API
1. Create Google Cloud project
2. Enable Sheets API
3. Create API key
4. Share sheet with service account
5. Add credentials to `.env.local`

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is proprietary software for Kartodrom Albania.

## 📞 Support

For support, email info@kartodrom.al or visit our [contact page](https://kartodrom.al/kontakt).

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Vercel for hosting platform
- TailwindCSS for utility-first CSS
- Framer Motion for animations

---

Built with ❤️ by [Kartodrom Albania Team](https://kartodrom.al)