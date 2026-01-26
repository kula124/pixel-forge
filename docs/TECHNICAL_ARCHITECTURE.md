# Technical Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                            │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    Next.js Frontend                      │   │
│  │    (React, Tailwind CSS, shadcn/ui, React Query)        │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         API LAYER                               │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                 Next.js API Routes                       │   │
│  │     /api/auth/*  /api/generate/*  /api/credits/*        │   │
│  └─────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
          ┌───────────────────┼───────────────────┐
          ▼                   ▼                   ▼
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│   AI Services   │  │    Database     │  │  File Storage   │
│   (Replicate)   │  │   (Supabase)    │  │    (R2/S3)      │
└─────────────────┘  └─────────────────┘  └─────────────────┘
```

---

## Technology Stack

### Frontend

| Component | Technology | Rationale |
|-----------|------------|-----------|
| Framework | Next.js 14+ (App Router) | Server components, API routes, excellent DX |
| Language | TypeScript | Type safety, better IDE support |
| Styling | Tailwind CSS | Rapid development, consistent design |
| UI Components | shadcn/ui | High-quality, customizable components |
| State Management | Zustand | Simple, lightweight global state |
| Server State | React Query (TanStack Query) | Caching, mutations, optimistic updates |
| Forms | React Hook Form + Zod | Validation, performance |
| File Upload | react-dropzone | Drag-and-drop, file validation |
| Animations | Framer Motion | Smooth micro-interactions |
| Icons | Lucide React | Consistent, lightweight icons |

### Backend

| Component | Technology | Rationale |
|-----------|------------|-----------|
| API | Next.js API Routes | Integrated with frontend, serverless |
| Auth | NextAuth.js v5 | Flexible, supports multiple providers |
| Database | PostgreSQL (Supabase) | Reliable, real-time capabilities |
| ORM | Prisma | Type-safe database access |
| Queue | Upstash Redis | Serverless job queue for async processing |
| Storage | Cloudflare R2 | S3-compatible, cost-effective |

### AI Services

| Use Case | Service | Model | Cost |
|----------|---------|-------|------|
| Headshot Generation | Replicate | Flux Kontext Pro | ~$0.04/image |
| Face Preservation | Replicate | InstantID / PuLID | ~$0.02/image |
| Image Generation | Replicate | Flux Pro | ~$0.05/image |
| Line Art | Replicate | Custom LoRA | ~$0.03/image |

### Infrastructure

| Component | Service | Rationale |
|-----------|---------|-----------|
| Hosting | Vercel | Optimized for Next.js, easy deployment |
| CDN | Cloudflare | Fast global edge caching |
| Monitoring | Vercel Analytics + Sentry | Performance and error tracking |
| CI/CD | GitHub Actions | Automated testing and deployment |

---

## Directory Structure

```
/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Auth-related routes
│   │   ├── sign-in/
│   │   └── sign-up/
│   ├── (dashboard)/              # Protected routes
│   │   ├── dashboard/
│   │   ├── studio/
│   │   │   ├── headshot/
│   │   │   ├── generate/
│   │   │   └── coloring/
│   │   ├── gallery/
│   │   └── settings/
│   ├── api/                      # API routes
│   │   ├── auth/
│   │   ├── generate/
│   │   │   ├── headshot/
│   │   │   └── image/
│   │   ├── credits/
│   │   └── webhooks/
│   ├── layout.tsx
│   ├── page.tsx                  # Landing page
│   └── globals.css
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── layout/                   # Layout components
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   ├── features/                 # Feature-specific components
│   │   ├── headshot/
│   │   ├── generation/
│   │   └── gallery/
│   └── shared/                   # Shared components
├── lib/
│   ├── api/                      # API client functions
│   ├── auth/                     # Auth configuration
│   ├── db/                       # Database utilities
│   ├── ai/                       # AI service integrations
│   │   ├── replicate.ts
│   │   └── prompts/
│   ├── storage/                  # File storage utilities
│   └── utils/                    # General utilities
├── hooks/                        # Custom React hooks
├── types/                        # TypeScript types
├── prisma/
│   └── schema.prisma            # Database schema
├── public/
│   ├── images/
│   └── presets/                 # Style preset thumbnails
├── docs/                        # Documentation
├── .env.example
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## Database Schema

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String       @id @default(cuid())
  email         String       @unique
  name          String?
  image         String?
  credits       Int          @default(10)
  createdAt     DateTime     @default(now())
  updatedAt     DateTime     @updatedAt
  
  accounts      Account[]
  generations   Generation[]
  transactions  Transaction[]
}

model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String?
  access_token      String?
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String?
  session_state     String?
  
  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@unique([provider, providerAccountId])
}

model Generation {
  id             String         @id @default(cuid())
  userId         String
  type           GenerationType
  status         GenerationStatus @default(PENDING)
  inputImageUrl  String?
  outputImageUrl String?
  stylePreset    String?
  parameters     Json?
  creditsUsed    Int
  errorMessage   String?
  createdAt      DateTime       @default(now())
  completedAt    DateTime?
  
  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@index([userId])
  @@index([createdAt])
}

model Transaction {
  id          String          @id @default(cuid())
  userId      String
  type        TransactionType
  amount      Int             // positive for earned, negative for spent
  description String
  metadata    Json?
  createdAt   DateTime        @default(now())
  
  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@index([userId])
}

model StylePreset {
  id          String   @id @default(cuid())
  name        String
  slug        String   @unique
  description String
  category    String
  thumbnail   String
  prompt      String   // AI prompt template
  isActive    Boolean  @default(true)
  sortOrder   Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

enum GenerationType {
  HEADSHOT
  CREATIVE
  COLORING
}

enum GenerationStatus {
  PENDING
  PROCESSING
  COMPLETED
  FAILED
}

enum TransactionType {
  SIGNUP_BONUS
  GENERATION
  PURCHASE
  REFUND
  PROMO
}
```

---

## API Endpoints

### Authentication

```
POST   /api/auth/signup          # Email signup
POST   /api/auth/signin          # Email signin
GET    /api/auth/session         # Get session
POST   /api/auth/signout         # Sign out
GET    /api/auth/callback/:provider  # OAuth callback
```

### Generation

```
POST   /api/generate/headshot    # Start headshot generation
POST   /api/generate/image       # Start image generation
POST   /api/generate/coloring    # Start coloring page generation
GET    /api/generate/:id         # Get generation status/result
GET    /api/generate/history     # Get user's generation history
DELETE /api/generate/:id         # Delete a generation
```

### Credits

```
GET    /api/credits/balance      # Get current balance
GET    /api/credits/history      # Get transaction history
POST   /api/credits/purchase     # Initiate credit purchase
```

### Webhooks

```
POST   /api/webhooks/replicate   # Replicate completion webhook
POST   /api/webhooks/stripe      # Stripe payment webhook
```

---

## AI Integration Details

### Replicate Setup

```typescript
// lib/ai/replicate.ts
import Replicate from 'replicate'

const replicate = new Replicate({
  auth: process.env.REPLICATE_API_TOKEN,
})

// Flux Kontext Pro for headshots
export async function generateHeadshot(
  imageUrl: string,
  preset: StylePreset
): Promise<string> {
  const output = await replicate.run(
    "black-forest-labs/flux-kontext-pro",
    {
      input: {
        image: imageUrl,
        prompt: preset.prompt,
        guidance_scale: 7.5,
        num_inference_steps: 28,
      }
    }
  )
  return output[0] // URL of generated image
}
```

### Prompt Templates

```typescript
// lib/ai/prompts/headshot-presets.ts

export const HEADSHOT_PRESETS = {
  linkedin_professional: {
    name: "LinkedIn Professional",
    prompt: `Transform this photo into a professional corporate headshot. 
      The subject should maintain their exact facial features and likeness.
      Professional studio lighting with soft shadows.
      Clean, solid neutral gray or light blue gradient background.
      Subject appears confident and approachable with a natural smile.
      Business professional attire (suit jacket or blazer).
      Sharp focus on face, subtle professional retouching.
      High-end corporate photography style.`,
    negativePrompt: "cartoon, illustration, painting, distorted face, different person"
  },
  
  creative_professional: {
    name: "Creative Professional",
    prompt: `Transform this photo into a modern creative professional headshot.
      Maintain the subject's exact facial features and likeness.
      Artistic lighting with subtle dramatic shadows.
      Modern textured or gradient background.
      Subject appears thoughtful and creative.
      Smart casual attire appropriate for creative industries.
      Contemporary photography style with artistic flair.`,
    negativePrompt: "corporate, stiff, cartoon, distorted"
  },
  
  // ... more presets
}
```

---

## File Storage Architecture

### Upload Flow

```
1. User selects file → Frontend validates (size, type)
2. Frontend requests presigned URL → API generates S3/R2 presigned URL
3. Frontend uploads directly to storage → Bypasses server
4. Frontend sends storage URL to API → API processes with AI
5. AI generates result → Stored in output bucket
6. API returns output URL → Frontend displays result
```

### Storage Structure

```
/uploads/
  /{user_id}/
    /{generation_id}/
      input.{ext}         # Original uploaded image

/outputs/
  /{user_id}/
    /{generation_id}/
      output.png          # Generated result
      thumbnail.webp      # Optimized thumbnail
```

---

## Security Considerations

### Authentication
- Use secure session tokens (HttpOnly cookies)
- Implement CSRF protection
- Rate limit auth endpoints
- Require email verification

### API Security
- Validate all inputs with Zod schemas
- Implement rate limiting per user
- Use API keys for AI services (server-side only)
- Validate webhook signatures

### File Upload Security
- Validate file types (magic bytes, not just extension)
- Limit file sizes (10MB max)
- Scan for malware (optional, future)
- Use presigned URLs with expiration

### Data Privacy
- Store minimal personal data
- Allow users to delete their data
- GDPR-compliant data handling
- Clear privacy policy

---

## Performance Optimization

### Frontend
- Image optimization with Next.js Image
- Code splitting with dynamic imports
- Prefetching for common navigation
- Service worker for offline support (future)

### Backend
- Edge functions for low-latency responses
- Connection pooling for database
- Redis caching for frequent queries
- CDN for static assets and images

### AI Generation
- Async processing with job queue
- Webhook-based completion notification
- Parallel processing when possible
- Fallback providers for reliability

---

## Monitoring & Observability

### Metrics to Track
- Generation success/failure rate
- Average generation time
- API response times
- Credit usage patterns
- User retention

### Tools
- **Vercel Analytics**: Performance monitoring
- **Sentry**: Error tracking
- **PostHog**: Product analytics (optional)
- **Uptime monitoring**: Better Stack or similar

---

## Deployment Pipeline

```
GitHub Push
    │
    ▼
GitHub Actions
    │
    ├── Run Tests
    ├── Run Linting
    ├── Type Check
    │
    ▼
Preview Deployment (PR)
    │
    ▼ (Merge to main)
Production Deployment
    │
    ├── Vercel Build
    ├── Database Migrations
    └── CDN Cache Invalidation
```

---

## Environment Variables

```env
# .env.example

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Database
DATABASE_URL=postgresql://...

# Auth
NEXTAUTH_SECRET=...
NEXTAUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...

# AI Services
REPLICATE_API_TOKEN=...

# Storage
R2_ACCOUNT_ID=...
R2_ACCESS_KEY_ID=...
R2_SECRET_ACCESS_KEY=...
R2_BUCKET_NAME=...
R2_PUBLIC_URL=...

# Payments (future)
STRIPE_SECRET_KEY=...
STRIPE_WEBHOOK_SECRET=...

# Monitoring
SENTRY_DSN=...
```

---

## Cost Estimates (Monthly)

### Low Volume (1,000 users, 5,000 generations)

| Service | Cost |
|---------|------|
| Vercel (Hobby → Pro) | $0 - $20 |
| Supabase (Free → Pro) | $0 - $25 |
| Cloudflare R2 (Free tier) | $0 |
| Replicate (~5,000 × $0.04) | $200 |
| **Total** | **$200 - $245** |

### Medium Volume (10,000 users, 50,000 generations)

| Service | Cost |
|---------|------|
| Vercel Pro | $20 |
| Supabase Pro | $25 |
| Cloudflare R2 | $5 |
| Replicate (~50,000 × $0.04) | $2,000 |
| **Total** | **~$2,050** |

### Key Insight
AI generation costs dominate. At $0.04/generation with 2x markup ($0.08 revenue), you need high volume to be profitable. Consider:
- Higher markup (3-4x)
- Subscription model
- Enterprise/bulk pricing
