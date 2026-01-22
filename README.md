# AI-Powered Real Estate Intelligence for Italy

A modern, premium real estate website with 3D-style UI/UX featuring an AI-powered real estate analysis tool for the Italian market.

## Features

- **Hero Section**: Full-screen hero with subtle 3D background using React Three Fiber
- **About Section**: Professional authority section highlighting expertise
- **AI Tool**: Interactive form for real estate analysis with backend API integration
- **Results Display**: Professional report-style layout with smooth animations
- **Location Section**: 3D globe visualization showing headquarters in Senigallia, Italy
- **Footer**: Minimal, elegant footer with contact information

## Tech Stack

- **Next.js 14** - React framework
- **Tailwind CSS** - Styling
- **React Three Fiber** - 3D graphics
- **Framer Motion** - Animations
- **TypeScript** - Type safety
- **Lucide React** - Icons

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Backend API Configuration

The frontend sends POST requests to `/api/real-estate-analysis`. 

To connect to your actual backend:

1. Set the `BACKEND_API_URL` environment variable in `.env.local`:
   ```
   BACKEND_API_URL=https://your-backend-api.com/api/real-estate-analysis
   ```

2. The API route handler in `app/api/real-estate-analysis/route.ts` will forward requests to your backend.

3. Currently, the API returns mock data for development. Update the route handler to connect to your actual backend.

## Deployment

This project is optimized and ready to deploy on Vercel:

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables if needed (e.g., `BACKEND_API_URL`)
4. Deploy

### Build Optimizations

The project includes several optimizations for faster builds and better performance:

- **Dynamic Imports**: 3D components are dynamically loaded to reduce initial bundle size
- **Package Optimization**: Next.js automatically optimizes imports from heavy packages
- **Standalone Output**: Optimized build output for production
- **Webpack Optimizations**: Configured for efficient bundling of Three.js and related packages
- **Vercel Configuration**: `vercel.json` includes optimized settings for deployment

### Vercel Recommendations

The project is configured to work with Vercel's free tier. For enhanced performance, you can optionally:

- Enable **Build Multiple Deployments Simultaneously** (Pro feature)
- Use a **bigger build machine** for faster builds (Pro feature)
- Configure **automatic client-server sync** (Pro feature)

These are optional and the project works perfectly on the free tier.

## Project Structure

```
├── app/
│   ├── api/
│   │   └── real-estate-analysis/
│   │       └── route.ts          # API route handler
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main page
├── components/
│   ├── Hero.tsx                  # Hero section
│   ├── Hero3DScene.tsx           # 3D scene for hero
│   ├── AboutSection.tsx          # About section
│   ├── AITool.tsx                # AI analysis tool
│   ├── ResultsPanel.tsx          # Results display
│   ├── LocationSection.tsx       # Location section
│   ├── LocationGlobe.tsx         # 3D globe component
│   └── Footer.tsx                # Footer
└── package.json
```

## Design Philosophy

- **Luxury Theme**: Dark color scheme with gold accents
- **3D Elements**: Subtle, professional 3D visuals (not gaming-style)
- **Smooth Animations**: Micro-interactions and transitions
- **Responsive**: Works on desktop and mobile
- **Professional**: Trustworthy, innovative, luxury feel

## License

Private project - All rights reserved

