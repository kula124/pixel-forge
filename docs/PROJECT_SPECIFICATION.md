# Project Specification: AI Image Generation Hub

## Project Overview

### Vision
Build an all-in-one AI image generation and enhancement platform that democratizes professional-quality visual content creation. Think "PhotoAI meets simplicity" — a hub where users can transform selfies into professional headshots, generate creative images, and create children's coloring pages, all through an intuitive UI-first experience.

### Mission Statement
Enable anyone to create stunning, professional-quality images without photography skills, expensive equipment, or complex prompts. Make AI image generation accessible through simple, visual interfaces.

### Project Codename
**PixelForge** (working title — to be finalized)

---

## Target Audience

### Primary Users (MVP Focus)
1. **Professionals** — Need LinkedIn headshots, corporate photos, professional avatars
2. **Job Seekers** — Want polished profile photos for applications
3. **Small Business Owners** — Need professional imagery without photographer costs
4. **Parents** — Want custom coloring pages for children
5. **Content Creators** — Need diverse imagery for social media

### Secondary Users (Future)
- Marketing teams needing product imagery
- Dating app users wanting better profile photos
- Real estate agents needing professional headshots
- Authors needing book cover imagery

---

## Core Features (MVP)

### Feature 1: Professional Avatar Transformation (Priority: HIGH)
**User Story**: As a professional, I want to upload a casual photo and get back a polished, LinkedIn-ready headshot.

**Flow**:
1. User uploads a selfie/photo
2. User selects a style preset (e.g., "LinkedIn Professional")
3. System processes image using AI
4. User receives transformed professional photo
5. User can download or regenerate

**Style Presets (Initial Set)**:
| Preset Name | Description | Use Case |
|-------------|-------------|----------|
| LinkedIn Professional | Clean, corporate look with neutral background | Business profiles |
| Creative Professional | Artistic, modern look with subtle styling | Creative industries |
| Corporate Executive | Formal, authoritative presence | C-suite, leadership |
| Startup Founder | Approachable yet professional | Tech, entrepreneurs |
| Real Estate Agent | Friendly, trustworthy appearance | Sales, client-facing |
| Healthcare Professional | Clean, clinical, trustworthy | Medical field |
| Academic/Author | Intellectual, approachable | Education, publishing |
| Dating Profile | Natural, attractive, authentic | Social apps |

### Feature 2: AI Image Generation (Priority: MEDIUM)
**User Story**: As a creative user, I want to generate images by selecting visual options rather than typing complex prompts.

**Flow**:
1. User selects generation parameters via UI controls:
   - Style (photorealistic, artistic, cartoon, etc.)
   - Subject (person, landscape, object, etc.)
   - Mood (bright, moody, vintage, etc.)
   - Color palette
   - Aspect ratio
2. Optional: Add text prompt for specifics
3. System generates image
4. User can iterate or download

**UI-First Approach**:
- Slider controls for parameters
- Visual style gallery for selection
- Preset combinations for quick starts
- Chat interface available but not primary

### Feature 3: Children's Coloring Page Generator (Priority: MEDIUM)
**User Story**: As a parent, I want to create custom coloring pages from photos or ideas for my children.

**Flow**:
1. User uploads photo OR selects generated image OR describes scene
2. System converts to cartoon/line-art style
3. System generates black-and-white contour version
4. User downloads printable PDF

**Technical Considerations**:
- Convert to simplified cartoon style first
- Extract clean line art
- Adjust line thickness based on target age
- Output as high-resolution PDF for printing

---

## Technical Architecture

### Frontend Stack
- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: React Query + Zustand
- **File Upload**: react-dropzone

### Backend Stack
- **API Routes**: Next.js API Routes
- **Database**: PostgreSQL (via Supabase or Neon)
- **Auth**: NextAuth.js or Clerk
- **Storage**: AWS S3 / Cloudflare R2
- **Queue**: Upstash Redis (for job processing)

### AI Services (Recommended)

Based on research, here are the recommended AI APIs:

#### For Professional Headshots (Primary)
| Service | Cost | Pros | Cons |
|---------|------|------|------|
| **Replicate - Flux Kontext Pro** | ~$0.04/image | High quality, maintains likeness, commercial use OK | Requires good prompts |
| **Replicate - Face Swap Models** | ~$0.01-0.02/image | Fast, cheap, good for style transfer | Less control |
| **fal.ai - Flux Kontext** | ~$0.04/image | Same quality, different API | Alternative option |

**Recommended Approach**: 
1. Use **Flux Kontext Pro** for image-to-image transformation
2. Pre-built prompts for each style preset
3. Face preservation through careful prompting

#### For General Image Generation
| Service | Cost | Pros | Cons |
|---------|------|------|------|
| **Replicate - FLUX.1 Schnell** | Free tier / ~$0.003/image | Fast, free option available | Lower quality |
| **Replicate - FLUX.1 Pro** | ~$0.05/image | High quality | More expensive |
| **Stability AI** | $0.02-0.08/image | Stable Diffusion variants | Variable quality |

#### For Coloring Pages
| Approach | Method |
|----------|--------|
| Style Transfer | Convert to cartoon style first using Flux |
| Edge Detection | Post-process with CV algorithms |
| Line Art Models | Specialized line art LoRAs on Replicate |

### Cost Estimation (Per User Session)

| Action | Estimated Cost |
|--------|----------------|
| Generate 1 professional headshot | $0.04-0.08 |
| Generate 1 creative image | $0.003-0.05 |
| Generate 1 coloring page | $0.05-0.10 |
| **Average session (3-5 generations)** | **$0.15-0.40** |

---

## Monetization Strategy (Recommendations)

### Option A: Credit-Based System
- Free tier: 5-10 credits on signup
- Credits: $0.10-0.20 each (2-3x markup on AI cost)
- Bundles: 50 credits for $5, 200 credits for $15

### Option B: Subscription Model
- Free: 5 generations/month
- Basic ($9/month): 50 generations
- Pro ($19/month): 200 generations
- Unlimited ($49/month): Fair use unlimited

### Option C: Pay-Per-Use
- Professional headshot: $1-2
- Creative image: $0.50
- Coloring page: $0.75

**Recommendation**: Start with Option A (credits) for flexibility during validation.

---

## User Experience Design

### Design Principles
1. **UI-First**: Visual controls over text prompts
2. **Progressive Disclosure**: Simple by default, power features available
3. **Instant Feedback**: Show progress, previews, estimates
4. **Mobile-Friendly**: Full functionality on mobile devices
5. **Delightful**: Smooth animations, satisfying interactions

### Key Screens

#### 1. Landing Page
- Hero with before/after showcase
- Feature cards for each capability
- Social proof / examples
- Clear CTA to start

#### 2. Dashboard
- Recent generations
- Credit balance
- Quick-start buttons for each feature
- Usage stats

#### 3. Professional Avatar Studio
- Large upload zone
- Style preset gallery (visual cards)
- Preview panel
- Generation progress
- Download/share options

#### 4. Image Generator
- Parameter controls panel
- Style gallery
- Live preview area
- History sidebar

#### 5. Coloring Page Creator
- Upload/generate toggle
- Age selector (affects line thickness)
- Preview of line art
- Print/download options

---

## Data Model (Simplified)

```
User
├── id
├── email
├── credits
├── subscription_tier
├── created_at

Generation
├── id
├── user_id
├── type (headshot | creative | coloring)
├── input_image_url
├── output_image_url
├── style_preset
├── parameters (JSON)
├── credits_used
├── created_at

StylePreset
├── id
├── name
├── category
├── prompt_template
├── thumbnail_url
├── is_active
```

---

## MVP Scope (Phase 1)

### In Scope
- [ ] User authentication (email/Google)
- [ ] Credit system (simple)
- [ ] Professional avatar feature (8 presets)
- [ ] Basic image upload/processing
- [ ] Download generated images
- [ ] Mobile-responsive design
- [ ] Basic analytics

### Out of Scope (Phase 1)
- AI video generation
- Team/enterprise features
- API access for developers
- Custom model training
- Social sharing features
- Batch processing

---

## Success Metrics

### Product Metrics
- Conversion rate (visitor → signup)
- Activation rate (signup → first generation)
- Generation success rate
- User satisfaction (rating system)

### Business Metrics
- Cost per generation
- Revenue per user
- Retention (7-day, 30-day)
- Credit purchase rate

---

## Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|------------|--------|------------|
| AI API costs spike | Medium | High | Rate limiting, caching, multiple providers |
| Poor image quality | Medium | High | Pre-tested prompts, quality checks |
| Copyright concerns | Low | High | Clear ToS, user responsibility |
| Scaling issues | Medium | Medium | Queue system, CDN for images |
| Competition | High | Medium | Focus on UX, niche features |

---

## Timeline Estimate

### Week 1-2: Foundation
- Project setup (Next.js, DB, Auth)
- Basic UI components
- File upload system

### Week 3-4: Core Feature
- Professional avatar feature
- AI integration (Replicate)
- Style presets

### Week 5-6: Polish & Launch
- Credit system
- Dashboard
- Landing page
- Testing & bug fixes

### Post-MVP
- Image generator feature
- Coloring page feature
- Analytics dashboard
- Payment integration

---

## Open Questions

1. **Branding**: Final product name and visual identity?
2. **Pricing**: Which monetization model to test first?
3. **AI Provider**: Start with Replicate or evaluate alternatives?
4. **Storage**: Self-hosted vs managed (S3/R2)?
5. **Legal**: Privacy policy, terms of service, consent for face processing?

---

## Next Steps

1. ✅ Complete project specification (this document)
2. ✅ Define feature set and user stories
3. ✅ Create Lovable prompt for prototype
4. [ ] Connect GitHub repository
5. [ ] Generate prototype with Lovable
6. [ ] Validate with potential users
7. [ ] Iterate based on feedback
