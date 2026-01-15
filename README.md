# Cheffl Website

Marketing website for Cheffl - Premium AI Recipe Generation app.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Font:** Inter (matching Flutter app)
- **Deployment:** Vercel

## Design System

This website uses the same design tokens as the Flutter app:

- **Primary Color:** `#1B4D3E` (Forest Green)
- **Accent Color:** `#D4A574` (Warm Gold)
- **Typography:** Inter font family
- **Style:** Minimalist, premium, Spotify/Apple inspired
- **Dark Mode:** Supported via CSS variables

## Getting Started

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Project Structure

```
cheffl-website/
├── app/
│   ├── layout.tsx      # Root layout with metadata
│   ├── page.tsx        # Home page
│   └── globals.css      # Design tokens and global styles
├── components/
│   ├── Hero.tsx         # Hero section
│   ├── Features.tsx     # Features showcase
│   ├── DownloadSection.tsx  # App download buttons
│   └── Footer.tsx       # Footer component
└── public/              # Static assets
```

## Deployment to Vercel

1. Push code to GitHub
2. Import project in Vercel dashboard
3. Vercel will auto-detect Next.js and configure build settings
4. Deploy!

The website will automatically deploy on every push to the main branch.

## Design Token Sync

Design tokens are manually synced with the Flutter app. When updating colors or design values:

1. Update `app/globals.css` with new design tokens
2. Update the Flutter app's `lib/core/constants/colors.dart` with the same values
3. Keep both projects in sync for consistent branding

## Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark mode support
- ✅ Smooth animations and transitions
- ✅ SEO optimized
- ✅ App Store and Google Play download links
- ✅ Premium, minimalist design matching the app

## Links

- **App Store:** [Coming Soon]
- **Google Play:** [Coming Soon]

## License

Private - All rights reserved.
