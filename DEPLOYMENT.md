# Deployment Guide - PixelForge

## 🐳 Docker Build

The application includes a multi-stage Dockerfile optimized for production deployments.

### Build Locally

```bash
docker build -t pixelforge .
```

### Run Locally with Docker

```bash
docker run -p 3000:3000 --env-file .env.local pixelforge
```

### Run with Docker Compose

```bash
docker-compose up
```

## 🚀 Coolify Deployment

Coolify is a self-hosted alternative to Vercel/Netlify. Here's how to deploy PixelForge:

### Prerequisites

1. A Coolify instance running on your server
2. A GitHub/GitLab repository with your code
3. Domain name (optional, but recommended)

### Step 1: Create New Application in Coolify

1. Log into your Coolify dashboard
2. Click **+ New Resource** → **Application**
3. Choose your Git provider and select this repository
4. Select the branch to deploy (e.g., `main`)

### Step 2: Configure Build Settings

In the Coolify application settings:

- **Build Type**: Dockerfile
- **Dockerfile Location**: `./Dockerfile`
- **Port**: `3000`
- **Health Check Path**: `/` (optional)

### Step 3: Environment Variables

Add the following environment variables in Coolify:

**Required (for now):**
```bash
NEXT_PUBLIC_APP_URL=https://your-domain.com
NODE_ENV=production
```

**When you integrate features, add:**

```bash
# Database
DATABASE_URL=postgresql://user:password@postgres:5432/pixelforge

# Authentication (NextAuth.js)
NEXTAUTH_SECRET=your-secret-here
NEXTAUTH_URL=https://your-domain.com

# OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# AI Services
REPLICATE_API_TOKEN=your-replicate-token

# Storage
R2_ACCOUNT_ID=your-r2-account-id
R2_ACCESS_KEY_ID=your-r2-access-key
R2_SECRET_ACCESS_KEY=your-r2-secret-key
R2_BUCKET_NAME=your-bucket-name
R2_PUBLIC_URL=https://your-r2-public-url.com

# Payments (Stripe)
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
```

### Step 4: Deploy

1. Click **Deploy** in Coolify
2. Wait for the build to complete (usually 2-5 minutes)
3. Your app will be available at the assigned URL or custom domain

### Step 5: Set Up Custom Domain (Optional)

1. In Coolify, go to your application settings
2. Click **Domains**
3. Add your domain (e.g., `pixelforge.yoursite.com`)
4. Coolify will automatically provision SSL certificates via Let's Encrypt

## 🔄 Continuous Deployment

Coolify supports automatic deployments:

1. In your application settings, enable **Auto Deploy**
2. Choose webhook or polling method
3. Every push to your selected branch will trigger a new deployment

## 📊 Monitoring & Logs

- **Logs**: View real-time logs in Coolify dashboard
- **Metrics**: Monitor CPU, memory, and network usage
- **Health Checks**: Coolify will restart the container if health checks fail

## 🐛 Troubleshooting

### Build Fails

Check Coolify logs for specific errors:
```bash
# Common issues:
# 1. Missing environment variables
# 2. TypeScript errors (run `pnpm exec tsc --noEmit` locally)
# 3. Build timeouts (increase build timeout in Coolify settings)
```

### Container Won't Start

1. Check environment variables are set correctly
2. Ensure port 3000 is exposed
3. Review container logs in Coolify

### Image is Too Large

The Dockerfile is already optimized with multi-stage builds. Final image size should be ~150-200MB.

## 📦 Alternative Deployment Options

### Vercel (Easiest)

```bash
pnpm install -g vercel
vercel
```

### Docker Registry + VPS

1. Build and push to a registry:
```bash
docker build -t your-registry.com/pixelforge .
docker push your-registry.com/pixelforge
```

2. Pull and run on your VPS:
```bash
docker pull your-registry.com/pixelforge
docker run -d -p 3000:3000 --env-file .env your-registry.com/pixelforge
```

## 🔐 Security Checklist

Before deploying to production:

- [ ] Set strong `NEXTAUTH_SECRET` (use `openssl rand -base64 32`)
- [ ] Use environment variables for all secrets (never commit `.env`)
- [ ] Enable HTTPS/SSL (Coolify does this automatically)
- [ ] Set up proper CORS if using external APIs
- [ ] Review and set CSP headers if needed
- [ ] Enable rate limiting for API routes
- [ ] Set up monitoring and error tracking (e.g., Sentry)

## 📝 Notes

- The Docker image uses Node 20 Alpine for minimal size
- Build output is configured as "standalone" for optimal Docker performance
- pnpm is used for faster, more efficient package management
- Health checks are included in docker-compose.yml
