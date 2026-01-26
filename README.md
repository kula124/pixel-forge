# PixelForge - AI Headshot Generator

Transform your photos into stunning professional headshots with AI. Built with Next.js 16, Tailwind CSS 4, and the PixelForge design system.

## ✨ Features

- 🎨 **Professional Headshots** - Transform casual photos into polished, LinkedIn-ready headshots
- 🎯 **Multiple Style Presets** - LinkedIn Professional, Creative Pro, Corporate Executive, and more
- 🚀 **Modern Stack** - Next.js 16 + Tailwind CSS 4 + TypeScript
- 🎭 **Beautiful UI** - Custom design system with gradients, animations, and glassmorphism
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- 🔐 **Authentication Ready** - Mock auth context (ready for NextAuth.js integration)
- 💳 **Credit System** - Built-in virtual currency system for AI generations

## 🛠 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) + Custom components
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Forms**: React Hook Form + Zod validation
- **State**: React Query + Context API
- **Language**: TypeScript
- **Linting**: [Biome](https://biomejs.dev/)
- **Package Manager**: pnpm

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- pnpm (or npm/yarn/bun)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd ai-photos

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 📜 Available Scripts

```bash
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm start        # Start production server
pnpm lint         # Run Biome linter
pnpm format       # Format code with Biome
```

## 🐳 Docker Deployment

Build and run with Docker:

```bash
# Build image
docker build -t pixelforge .

# Run container
docker run -p 3000:3000 --env-file .env.local pixelforge

# Or use Docker Compose
docker-compose up
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions including Coolify, Vercel, and VPS deployments.

## 📁 Project Structure

```
/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # Root layout with providers
│   │   ├── page.tsx           # Landing page
│   │   └── globals.css        # Global styles + design system
│   ├── components/
│   │   ├── ui/                # shadcn/ui components
│   │   ├── layout/            # Header, Footer
│   │   ├── Landing.tsx        # Landing page component
│   │   ├── BeforeAfterSlider.tsx
│   │   └── Providers.tsx      # Client-side providers
│   ├── contexts/
│   │   └── AuthContext.tsx    # Authentication context
│   ├── hooks/                 # Custom React hooks
│   ├── lib/
│   │   └── utils.ts          # Utility functions
│   ├── types/
│   │   └── index.ts          # TypeScript types
│   └── data/
│       └── stylePresets.ts   # Style preset data
├── public/                    # Static assets
├── docs/                      # Project documentation
├── Dockerfile                 # Multi-stage Docker build
├── docker-compose.yml         # Docker Compose config
└── DEPLOYMENT.md             # Deployment guide
```

## 🎨 Design System

PixelForge includes a comprehensive design system:

- **Color Palette**: Purple primary with gradient accents
- **Typography**: Inter font family
- **Components**: 50+ shadcn/ui components
- **Animations**: Gradient shifts, glowing buttons, floating elements
- **Custom Utilities**: Glass effects, gradients, shadows
- **Dark Mode**: Full dark mode support

## 🔧 Environment Variables

Copy `.env.example` to `.env.local` and configure:

```bash
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Database (when integrated)
# DATABASE_URL=postgresql://...

# Auth (when integrated)
# NEXTAUTH_SECRET=...
# NEXTAUTH_URL=...

# AI Services (when integrated)
# REPLICATE_API_TOKEN=...
```

See `.env.example` for the complete list.

## 🗺 Roadmap

- [x] Landing page with hero, features, testimonials
- [x] Responsive header and footer
- [x] Design system and UI components
- [x] Docker deployment setup
- [ ] Authentication (NextAuth.js)
- [ ] Database integration (Prisma + PostgreSQL)
- [ ] AI image generation (Replicate API)
- [ ] User dashboard
- [ ] Headshot studio page
- [ ] Gallery and settings pages
- [ ] Payment integration (Stripe)

## 📚 Documentation

- [Project Specification](./docs/PROJECT_SPECIFICATION.md)
- [Feature Set](./docs/FEATURE_SET.md)
- [Technical Architecture](./docs/TECHNICAL_ARCHITECTURE.md)
- [Deployment Guide](./DEPLOYMENT.md)

## 🤝 Contributing

This is a personal project, but feedback and suggestions are welcome!

## 📄 License

MIT

---

Built with ❤️ using Next.js, Tailwind CSS, and shadcn/ui
