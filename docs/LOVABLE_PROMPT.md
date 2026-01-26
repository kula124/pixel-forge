# Lovable Prompt: AI Image Generation Hub

## How to Use This Prompt

Copy the entire prompt below and paste it into Lovable (lovable.dev) to generate your prototype. The prompt is structured to give Lovable clear direction while allowing flexibility in implementation.

---

## THE PROMPT

```
Create a modern AI image generation web app called "PixelForge" (working title) with a clean, professional design inspired by photoai.com. The app should feel premium, fast, and delightful to use.

## CORE FUNCTIONALITY

Build an AI-powered headshot generator where users can:
1. Upload a selfie/photo
2. Select from style presets (visual cards)
3. Click to generate a professional headshot
4. Download the result

## PAGES TO CREATE

### 1. Landing Page (/)
- Hero section with compelling headline: "Transform Your Photo into a Professional Headshot in Seconds"
- Before/after comparison showcase (use placeholder images)
- Feature cards highlighting the main capabilities:
  * Professional Headshots
  * AI Image Generation (coming soon)
  * Coloring Page Creator (coming soon)
- Social proof section with testimonials (use placeholder text)
- Pricing preview (show credits-based model)
- Clear CTA button: "Get Started Free"
- Modern gradient background (subtle purple/blue)

### 2. Dashboard (/dashboard)
- Requires authentication
- Welcome message with user name
- Credit balance display (prominent)
- Quick action cards:
  * "Create Professional Headshot" (main CTA)
  * "Generate Image" (greyed out, "Coming Soon")
  * "Create Coloring Page" (greyed out, "Coming Soon")
- Recent generations grid (thumbnails)
- Clean sidebar navigation

### 3. Headshot Studio (/studio/headshot)
- Large drag-and-drop upload zone
- After upload: show preview of uploaded image
- Style preset selector as visual card grid:
  * LinkedIn Professional
  * Creative Professional
  * Corporate Executive
  * Startup Founder
  * Real Estate Agent
  * Healthcare Professional
  * Academic/Author
  * Dating Profile
- Each card has: thumbnail, name, short description
- "Generate" button (shows credit cost: "2 credits")
- Loading state with progress indicator
- Result display with:
  * Large generated image
  * "Download" button
  * "Regenerate" button
  * "Back to Studio" button

### 4. Gallery (/gallery)
- Grid of all user's past generations
- Each item shows: thumbnail, type badge, date
- Click to view full size
- Download and delete options
- Filter tabs: All, Headshots, Creative, Coloring
- Empty state for new users

### 5. Settings (/settings)
- Profile section (name, email)
- Credit balance and transaction history
- Plan/subscription info (placeholder)
- Delete account option

### 6. Authentication
- Sign in page (/sign-in)
- Sign up page (/sign-up)
- Google OAuth button
- Email/password forms
- "New users get 10 free credits!" message

## DESIGN REQUIREMENTS

### Visual Style
- Clean, modern, minimal design
- Color palette: Deep purple primary (#7C3AED), light backgrounds
- Subtle gradients and shadows
- Rounded corners (8-12px)
- Generous whitespace
- Inter or similar modern font

### Components to Use
- shadcn/ui components throughout
- Lucide icons
- Framer Motion for subtle animations
- Tailwind CSS for styling

### Key UI Elements
- Floating header with: logo, navigation, credit badge, user menu
- Toast notifications for success/error states
- Modal dialogs for confirmations
- Skeleton loaders for async content
- Responsive: works on mobile and desktop

## DATA/STATE

### User State
- Authenticated user object
- Credit balance (default: 10 for new users)
- Array of generations

### Generation Object
```typescript
{
  id: string
  type: 'headshot' | 'creative' | 'coloring'
  inputImageUrl: string
  outputImageUrl: string
  stylePreset: string
  creditsUsed: number
  createdAt: Date
}
```

## MOCK DATA & INTERACTIONS

Since this is a prototype:
- Use placeholder images for style preset thumbnails
- Simulate generation with a 3-second delay and return a placeholder result
- Mock the credit system (deduct 2 credits per generation)
- Store generations in local state (not persisted)
- Use hardcoded user data for authenticated state

## TECHNICAL NOTES

- Use Next.js App Router
- Implement with TypeScript
- Use React Query or SWR for data fetching patterns
- Keep components modular and reusable
- Add loading and error states throughout

## PRIORITY ORDER

1. Landing page (impressive first impression)
2. Headshot studio (core feature)
3. Authentication UI
4. Dashboard
5. Gallery
6. Settings

Make it feel polished, fast, and professional. Users should immediately understand what the app does and want to try it.
```

---

## FOLLOW-UP PROMPTS

After initial generation, use these to refine:

### Improve Landing Page
```
Make the landing page more impactful:
- Add animated gradient background
- Include an interactive before/after slider for the hero
- Add floating mockups showing the app
- Improve the CTA with a glowing effect
- Add customer logos section (placeholder)
```

### Enhance Headshot Studio
```
Improve the headshot studio UX:
- Add drag-and-drop file upload with visual feedback
- Show file requirements (size, format) clearly
- Make preset cards more visual with hover effects
- Add a side-by-side comparison view (original vs result)
- Include tips for best results
```

### Add Polish
```
Add micro-interactions and polish:
- Smooth page transitions
- Button hover animations
- Success confetti after generation
- Skeleton loading states everywhere
- Tooltip hints for new users
```

### Mobile Optimization
```
Ensure great mobile experience:
- Collapsible sidebar on mobile
- Touch-friendly preset cards
- Full-screen generation result view
- Bottom navigation bar on mobile
- Camera capture option for upload
```

---

## NOTES FOR DEVELOPMENT

### What Lovable Will Generate
- Full Next.js project structure
- All UI components
- Page routing
- Mock data and interactions
- Responsive design

### What You'll Need to Add Later
- Real AI integration (Replicate API)
- Database connection (Supabase/Neon)
- Authentication (NextAuth/Clerk)
- Payment processing (Stripe)
- Image storage (R2/S3)
- Analytics

### Testing the Prototype
1. Generate with Lovable
2. Test all user flows
3. Note what works and what needs adjustment
4. Iterate with follow-up prompts
5. Export code when satisfied
6. Connect to real services

---

## ALTERNATIVE: MINIMAL MVP PROMPT

If the full prompt is too complex, use this minimal version:

```
Create a simple AI headshot generator web app:

1. Landing page with hero and CTA
2. Upload page where users can:
   - Upload a photo
   - Select from 4 style presets (LinkedIn, Creative, Corporate, Casual)
   - Click "Generate" 
   - See a mock result after 3 seconds
   - Download the result

3. Use shadcn/ui, Tailwind, and a modern purple color scheme
4. Make it responsive and polished

Keep it simple but professional-looking.
```

---

## SUCCESS CRITERIA

The prototype is successful if:
- [ ] Landing page clearly communicates value proposition
- [ ] User can complete the upload → select → generate → download flow
- [ ] Design feels professional and premium
- [ ] Works on both desktop and mobile
- [ ] Easy to understand without instructions
- [ ] Makes you want to try the real product
