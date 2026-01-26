# PixelForge Documentation

Welcome to the PixelForge project documentation. This folder contains all specifications, technical details, and resources for building the AI Image Generation Hub.

## 📁 Document Index

| Document | Description |
|----------|-------------|
| [PROJECT_SPECIFICATION.md](./PROJECT_SPECIFICATION.md) | Complete project overview, vision, features, and roadmap |
| [FEATURE_SET.md](./FEATURE_SET.md) | Detailed user stories and acceptance criteria |
| [TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md) | System design, tech stack, and infrastructure |
| [LOVABLE_PROMPT.md](./LOVABLE_PROMPT.md) | Ready-to-use prompt for generating prototype with Lovable |

## 🚀 Quick Start

### 1. Generate Prototype
Copy the prompt from [LOVABLE_PROMPT.md](./LOVABLE_PROMPT.md) into [Lovable](https://lovable.dev) to generate a working prototype.

### 2. Review Specifications
Read through the [PROJECT_SPECIFICATION.md](./PROJECT_SPECIFICATION.md) to understand the full scope and vision.

### 3. Understand Features
Check [FEATURE_SET.md](./FEATURE_SET.md) for detailed user stories and acceptance criteria.

### 4. Technical Implementation
Refer to [TECHNICAL_ARCHITECTURE.md](./TECHNICAL_ARCHITECTURE.md) when building the production version.

## 🎯 MVP Scope

The Minimum Viable Product focuses on:

1. **Professional Avatar Transformation** - Upload photo → Select style → Get professional headshot
2. **User Authentication** - Sign up/in with email or Google
3. **Credit System** - 10 free credits on signup, deduct per generation
4. **Image Gallery** - View, download, delete past generations

## 📊 Key Metrics to Track

- Conversion: Visitor → Signup
- Activation: Signup → First generation
- Retention: Return visits
- Revenue: Credit purchases (post-MVP)

## 🛠 Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14+, TypeScript, Tailwind CSS, shadcn/ui |
| Backend | Next.js API Routes, Prisma ORM |
| Database | PostgreSQL (Supabase) |
| AI | Replicate (Flux Kontext Pro) |
| Storage | Cloudflare R2 |
| Auth | NextAuth.js |
| Hosting | Vercel |

## 📝 Open Tasks

- [ ] Finalize product name and branding
- [ ] Connect GitHub repository
- [ ] Generate prototype with Lovable
- [ ] User testing and feedback
- [ ] Iterate on design
- [ ] Build production version

## 🤝 Contributing

When adding documentation:
1. Use Markdown format
2. Include clear headers and structure
3. Add to the index in this README
4. Commit with descriptive messages

---

*Last updated: January 2025*
