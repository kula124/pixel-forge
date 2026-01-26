"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  Image,
  Palette,
  Play,
  Shield,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { CustomerLogos } from "@/components/CustomerLogos";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: Sparkles,
    title: "Professional Headshots",
    description:
      "Transform any selfie into a polished, professional headshot in seconds.",
    available: true,
  },
  {
    icon: Image,
    title: "AI Image Generation",
    description:
      "Create stunning images from text descriptions with our AI engine.",
    available: false,
  },
  {
    icon: Palette,
    title: "Coloring Page Creator",
    description:
      "Turn photos into beautiful coloring pages for kids and adults.",
    available: false,
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Marketing Director",
    content:
      "PixelForge saved me hundreds on professional photography. The results are incredible!",
    avatar: "S",
  },
  {
    name: "Marcus Johnson",
    role: "Startup Founder",
    content:
      "I updated my entire team's LinkedIn photos in under an hour. Game changer.",
    avatar: "M",
  },
  {
    name: "Emily Rodriguez",
    role: "Freelance Designer",
    content:
      "The quality rivals expensive studio sessions. My clients love it.",
    avatar: "E",
  },
];

const pricingFeatures = [
  "10 free credits to start",
  "Professional-quality headshots",
  "Multiple style presets",
  "Instant download",
  "Commercial license included",
];

export default function Landing() {
  return (
    <div className="min-h-screen">
      <Header />

      {/* Hero Section with Animated Background */}
      <section className="relative pt-32 pb-20 overflow-hidden animated-gradient-bg">
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl"
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] gradient-glow opacity-30" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary mb-6"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-secondary-foreground">
                  AI-Powered Image Studio
                </span>
              </motion.div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-foreground">
                Transform Your Photo into a{" "}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
                  Professional Headshot
                </span>{" "}
                in Seconds
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10">
                Upload any selfie and let our AI create stunning, studio-quality
                headshots. Perfect for LinkedIn, resumes, and professional
                profiles.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link href="/sign-up">
                  <Button
                    size="lg"
                    className="glow-button glow-button-active gradient-primary text-primary-foreground h-14 px-8 text-base rounded-xl"
                  >
                    Get Started Free
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  className="h-14 px-8 text-base rounded-xl"
                >
                  <Play className="mr-2 w-5 h-5" />
                  Watch Demo
                </Button>
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 text-sm text-muted-foreground"
              >
                <Check className="w-4 h-4 inline mr-1 text-success" />
                No credit card required • 10 free credits included
              </motion.p>
            </motion.div>

            {/* Right Column - Interactive Slider & Floating Mockups */}
            <div className="relative">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative z-10"
              >
                <BeforeAfterSlider
                  beforeImage="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop"
                  afterImage="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&h=600&fit=crop&crop=face"
                />
              </motion.div>

              {/* Floating Mockups */}
              <motion.div
                initial={{ opacity: 0, x: -30, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.6, duration: 0.5 }}
                className="absolute -left-8 top-8 w-32 float-slow hidden lg:block"
              >
                <div className="rounded-xl overflow-hidden shadow-elevated bg-card border border-border p-2">
                  <img
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face"
                    alt="Sample headshot"
                    className="w-full aspect-square rounded-lg object-cover"
                  />
                  <p className="text-xs font-medium text-center mt-2 text-muted-foreground">
                    Creative Pro
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30, y: -20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="absolute -right-4 -bottom-4 w-36 float-medium hidden lg:block"
              >
                <div className="rounded-xl overflow-hidden shadow-elevated bg-card border border-border p-2">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop&crop=face"
                    alt="Sample headshot"
                    className="w-full aspect-square rounded-lg object-cover"
                  />
                  <p className="text-xs font-medium text-center mt-2 text-muted-foreground">
                    Executive
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Logos */}
      <CustomerLogos />

      {/* Features Section */}
      <section id="features" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Your Complete AI Image Studio
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional headshots are just the beginning. More powerful
              features coming soon.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-8 rounded-2xl border ${
                  feature.available
                    ? "bg-gradient-to-b from-secondary/50 to-background border-primary/20 shadow-soft"
                    : "bg-muted/30 border-border"
                }`}
              >
                {!feature.available && (
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-muted text-xs font-medium text-muted-foreground">
                    Coming Soon
                  </div>
                )}
                <div
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
                    feature.available ? "gradient-primary" : "bg-muted"
                  }`}
                >
                  <feature.icon
                    className={`w-7 h-7 ${feature.available ? "text-primary-foreground" : "text-muted-foreground"}`}
                  />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
                {feature.available && (
                  <Link
                    href="/studio/headshot"
                    className="inline-flex items-center mt-4 text-primary font-medium hover:underline"
                  >
                    Try it now <ArrowRight className="ml-1 w-4 h-4" />
                  </Link>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Three Simple Steps
            </h2>
            <p className="text-lg text-muted-foreground">
              Get your professional headshot in under a minute
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: "1",
                title: "Upload Your Photo",
                desc: "Any clear selfie or photo works great",
              },
              {
                step: "2",
                title: "Choose Your Style",
                desc: "Pick from professional presets",
              },
              {
                step: "3",
                title: "Download & Share",
                desc: "Get your polished headshot instantly",
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6 shadow-glow">
                  <span className="text-2xl font-bold text-primary-foreground">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Loved by Professionals
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands who've upgraded their professional image
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-card border border-border"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-warning text-warning"
                    />
                  ))}
                </div>
                <p className="text-foreground mb-6">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-medium">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section id="pricing" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-lg mx-auto text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Simple, Credit-Based Pricing
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              Start free and pay only for what you use
            </p>

            <div className="p-8 rounded-2xl bg-card border border-border shadow-soft">
              <div className="flex items-center justify-center gap-2 mb-6">
                <Zap className="w-6 h-6 text-primary" />
                <span className="text-2xl font-bold">2 credits</span>
                <span className="text-muted-foreground">per headshot</span>
              </div>

              <ul className="space-y-3 mb-8">
                {pricingFeatures.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-success flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link href="/sign-up">
                <Button
                  size="lg"
                  className="w-full glow-button glow-button-active gradient-primary text-primary-foreground h-12 rounded-xl"
                >
                  Start Free — Get 10 Credits
                </Button>
              </Link>

              <div className="flex items-center justify-center gap-2 mt-4 text-sm text-muted-foreground">
                <Shield className="w-4 h-4" />
                <span>Secure payments via Stripe</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center p-12 rounded-3xl gradient-primary shadow-glow relative overflow-hidden"
          >
            {/* Decorative shimmer */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" />

            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4 relative z-10">
              Ready to Transform Your Image?
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 relative z-10">
              Join thousands of professionals who've upgraded their headshots
              with PixelForge.
            </p>
            <Link href="/sign-up">
              <Button
                size="lg"
                variant="secondary"
                className="h-12 px-8 text-base shadow-lg relative z-10"
              >
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
