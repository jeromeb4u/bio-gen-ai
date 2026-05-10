"use client";

import { useState } from "react";
import {
  Sparkles,
  Zap,
  Target,
  Copy,
  Check,
  Menu,
  X,
  Palette,
  Fingerprint,
  BarChart3,
  RefreshCw,
  Users,
  Globe,
  Star,
  TrendingUp,
  ChevronRight,
} from "lucide-react";

// Navbar
function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">BioGenAI</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-muted hover:text-text transition-colors text-sm">
              Features
            </a>
            <a href="#platforms" className="text-muted hover:text-text transition-colors text-sm">
              Platforms
            </a>
            <a href="#pricing" className="text-muted hover:text-text transition-colors text-sm">
              Pricing
            </a>
            <button className="bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-all">
              Try Free
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-text p-2"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-3">
            <a href="#features" className="block text-muted hover:text-text text-sm py-2">Features</a>
            <a href="#platforms" className="block text-muted hover:text-text text-sm py-2">Platforms</a>
            <a href="#pricing" className="block text-muted hover:text-text text-sm py-2">Pricing</a>
            <button className="w-full bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-lg text-sm font-semibold">
              Try Free
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

// Hero
function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-surface border border-border rounded-full px-4 py-2 mb-8">
          <Zap className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted">AI-powered bio generation</span>
        </div>
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
          Your first impression.
          <br />
          <span className="gradient-text">Generated.</span>
        </h1>
        <p className="text-lg sm:text-xl text-muted max-w-2xl mx-auto mb-10">
          Stop tweaking for hours. BioGenAI creates platform-perfect bios for TikTok, YouTube, Instagram & Twitter — optimized for algorithm keywords and your specific niche.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-all glow-primary">
            Generate Your Bio Free
          </button>
          <button className="text-muted hover:text-text transition-colors text-sm flex items-center gap-1">
            See examples <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

// Bio Preview
function BioPreview() {
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const platforms = ["TikTok", "YouTube", "Instagram", "Twitter"];

  const mockBios = [
    {
      platform: "TikTok",
      text: "Fitness coach | Lifting heavy & living large 💪 DM for custom plans 🏋️ #fitness #gains",
    },
    {
      platform: "YouTube",
      text: "Breaking gaming records & making you laugh | 500K+ gamers trust my builds 🎮 New video every Tuesday",
    },
    {
      platform: "Instagram",
      text: "Travel photographer capturing magic worldwide ✨ DM for collabs | Based in Bali 📍",
    },
    {
      platform: "Twitter",
      text: "Writing about startups, AI & what nobody's saying | 12 years in tech | Opinions are my own 🧵",
    },
    {
      platform: "TikTok",
      text: "Chef who got fired, then went viral | Teaching real cooking, no BS 🍳 Get my free recipe guide ↓",
    },
  ];

  const handleGenerate = () => {
    setGenerating(true);
    setGenerated(false);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 2000);
  };

  const handleCopy = (index: number) => {
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Input Panel */}
          <div className="bg-surface border border-border rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6">Try it live</h3>
            <div className="space-y-5">
              <div>
                <label className="text-sm text-muted mb-2 block">Your Niche</label>
                <select className="w-full bg-background border border-border rounded-xl px-4 py-3 text-text outline-none focus:border-primary transition-colors">
                  <option value="">Select your niche...</option>
                  <option value="fitness">Fitness & Health</option>
                  <option value="gaming">Gaming & Esports</option>
                  <option value="travel">Travel & Adventure</option>
                  <option value="food">Food & Cooking</option>
                  <option value="tech">Tech & Startups</option>
                  <option value="fashion">Fashion & Beauty</option>
                  <option value="finance">Finance & Investing</option>
                  <option value="comedy">Comedy & Entertainment</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-muted mb-2 block">Audience Size</label>
                <select className="w-full bg-background border border-border rounded-xl px-4 py-3 text-text outline-none focus:border-primary transition-colors">
                  <option value="">Select audience size...</option>
                  <option value="starter">Just starting (0-1K)</option>
                  <option value="growing">Growing (1K-10K)</option>
                  <option value="established">Established (10K-100K)</option>
                  <option value="influencer">Influencer (100K+)</option>
                </select>
              </div>
              <div>
                <label className="text-sm text-muted mb-2 block">Content Style</label>
                <select className="w-full bg-background border border-border rounded-xl px-4 py-3 text-text outline-none focus:border-primary transition-colors">
                  <option value="">Select content style...</option>
                  <option value="educational">Educational / Tutorial</option>
                  <option value="entertaining">Entertaining / Funny</option>
                  <option value="inspirational">Inspirational / Motivational</option>
                  <option value="authentic">Authentic / Real</option>
                  <option value="professional">Professional / Polished</option>
                </select>
              </div>
              <button
                onClick={handleGenerate}
                disabled={generating}
                className="w-full bg-primary hover:bg-primary/90 disabled:opacity-50 text-white px-6 py-4 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
              >
                {generating ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Generate Bios
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Output Panel */}
          <div className="bg-surface border border-border rounded-2xl p-8">
            <h3 className="text-2xl font-bold mb-6">Generated Bios</h3>
            <div className="space-y-4">
              {!generated && !generating && (
                <div className="text-center py-16 text-muted">
                  <Fingerprint className="w-12 h-12 mx-auto mb-4 opacity-30" />
                  <p>Select options and hit Generate</p>
                </div>
              )}

              {generating && (
                <>
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="border border-border rounded-xl p-4">
                      <div className="skeleton h-4 w-24 mb-3" />
                      <div className="skeleton h-5 w-full mb-2" />
                      <div className="skeleton h-5 w-3/4" />
                    </div>
                  ))}
                </>
              )}

              {generated && (
                <>
                  {mockBios.map((bio, i) => (
                    <div
                      key={i}
                      className="border border-border rounded-xl p-4 card-hover"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                          {bio.platform}
                        </span>
                        <button
                          onClick={() => handleCopy(i)}
                          className="text-xs flex items-center gap-1 text-muted hover:text-text transition-colors"
                        >
                          {copiedIndex === i ? (
                            <>
                              <Check className="w-4 h-4 text-success" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="w-4 h-4" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                      <p className="text-sm leading-relaxed">{bio.text}</p>
                    </div>
                  ))}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Features
function Features() {
  const features = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Multi-Platform Bios",
      desc: "Optimized for TikTok, YouTube, Instagram & Twitter — each platform's unique vibe built in.",
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Algorithm Keyword Optimization",
      desc: "We research what the algo wants and weave those keywords naturally into your bio.",
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Emoji Placement",
      desc: "Strategic emoji positioning that catches eyes without looking spammy or desperate.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Audience-Targeted Tone",
      desc: "Your bio sounds like you — not a generic template. Match your niche and follower expectations.",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Character Count Adaptation",
      desc: "Twitter's 160, Instagram's 150, TikTok's 80 — perfect fit every time, no cutting.",
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: "Bio Variations",
      desc: "Generate multiple options so you're never stuck with just one choice. Pick your vibe.",
    },
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Everything you need</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Built by creators, for creators. Every feature designed to make you look professional from day one.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-surface border border-border rounded-2xl p-6 card-hover"
            >
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mb-4">
                {f.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-muted text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// How It Works
function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Enter Your Niche & Platform",
      desc: "Tell us what you do, who you're talking to, and which platform you're posting on. We'll do the rest.",
    },
    {
      num: "02",
      title: "AI Generates Optimized Bios",
      desc: "Our AI crafts multiple bio options, optimized for algorithm keywords, emoji placement, and character limits.",
    },
    {
      num: "03",
      title: "Pick & Copy",
      desc: "Browse your options, pick your favorite, and copy it with one click. Done. Go viral.",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">How it works</h2>
          <p className="text-muted text-lg">Three steps to a bio that actually converts.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-6xl font-bold text-primary/20 mb-4">{s.num}</div>
              <h3 className="text-xl font-bold mb-3">{s.title}</h3>
              <p className="text-muted text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Stats Bar
function StatsBar() {
  const stats = [
    { value: "120K+", label: "Creators Served" },
    { value: "2.5M+", label: "Bios Generated" },
    { value: "4.8★", label: "Average Rating" },
    { value: "87%", label: "Profile Conversion Lift" },
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 border-y border-border">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <div key={i} className="text-center">
            <div className="text-3xl sm:text-4xl font-bold gradient-text mb-1">{s.value}</div>
            <div className="text-muted text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Testimonials
function Testimonials() {
  const testimonials = [
    {
      name: "Alex Rivera",
      handle: "@alexrivera_fit",
      platform: "TikTok",
      followers: "340K → 520K",
      growth: "+53%",
      quote:
        "My engagement went through the roof after switching to a BioGenAI bio. The algorithm keywords actually work.",
    },
    {
      name: "Mia Chen",
      handle: "@miagreens",
      platform: "YouTube",
      followers: "89K → 210K",
      growth: "+136%",
      quote:
        "I was skeptical but BioGenAI completely changed my channel's first impression. Subscribers actually click through now.",
    },
    {
      name: "Jordan Lee",
      handle: "@jordanleewrites",
      platform: "Twitter",
      followers: "12K → 45K",
      growth: "+275%",
      quote:
        "The keyword optimization is unreal. My mentions and follows jumped 3x within a month of updating my bio.",
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Creators winning</h2>
          <p className="text-muted text-lg">Real results from real creators who switched their bios.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-surface border border-border rounded-2xl p-6 card-hover">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-muted text-xs">{t.handle}</div>
                </div>
              </div>
              <p className="text-sm text-muted mb-4">&quot;{t.quote}&quot;</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                  {t.platform}
                </span>
                <div className="text-right">
                  <div className="text-success font-bold text-sm">{t.growth}</div>
                  <div className="text-muted text-xs">followers: {t.followers}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Pricing
function Pricing() {
  const tiers = [
    {
      name: "Starter",
      price: "$0",
      period: "/mo",
      desc: "For creators just starting out.",
      features: ["3 bios per month", "All platforms", "Basic keyword optimization"],
      cta: "Get Started",
      highlight: false,
    },
    {
      name: "Growth",
      price: "$9",
      period: "/mo",
      desc: "For growing creators who need more.",
      features: [
        "15 bios per month",
        "All platforms",
        "Algorithm keyword optimization",
        "Emoji placement",
        "Bio variations",
      ],
      cta: "Start Growing",
      highlight: true,
    },
    {
      name: "Pro",
      price: "$19",
      period: "/mo",
      desc: "For serious creators and influencers.",
      features: [
        "Unlimited bios",
        "All platforms",
        "Algorithm keyword optimization",
        "Emoji placement",
        "Bio variations",
        "Keyword tracking",
        "Competitor analysis",
      ],
      cta: "Go Pro",
      highlight: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Simple pricing</h2>
          <p className="text-muted text-lg">Start free. Upgrade when you're ready to grow.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <div
              key={i}
              className={`rounded-2xl p-8 border card-hover ${
                t.highlight
                  ? "border-primary bg-primary/5 relative"
                  : "border-border bg-background"
              }`}
            >
              {t.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-lg font-bold mb-1">{t.name}</h3>
              <p className="text-muted text-sm mb-4">{t.desc}</p>
              <div className="mb-6">
                <span className="text-4xl font-bold">{t.price}</span>
                <span className="text-muted text-sm">{t.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {t.features.map((f, j) => (
                  <li key={j} className="text-sm flex items-center gap-2">
                    <Check className="w-4 h-4 text-success flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-xl font-semibold transition-all ${
                  t.highlight
                    ? "bg-primary hover:bg-primary/90 text-white"
                    : "border border-border hover:border-primary hover:text-primary"
                }`}
              >
                {t.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl font-bold mb-6">
          Your next viral bio is
          <br />
          <span className="gradient-text">one click away.</span>
        </h2>
        <p className="text-muted text-lg mb-10">
          Stop guessing. Start converting. Join 120,000+ creators who upgraded their first impression.
        </p>
        <button className="bg-primary hover:bg-primary/90 text-white px-10 py-5 rounded-xl text-lg font-semibold transition-all glow-primary">
          Generate Your Bio Now — Free
        </button>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="border-t border-border py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">BioGenAI</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted">
            <a href="#" className="hover:text-text transition-colors">Privacy</a>
            <a href="#" className="hover:text-text transition-colors">Terms</a>
            <a href="#" className="hover:text-text transition-colors">Twitter</a>
            <a href="#" className="hover:text-text transition-colors">Instagram</a>
          </div>
          <div className="text-sm text-muted">
            © 2026 BioGenAI. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main Page
export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <BioPreview />
      <Features />
      <HowItWorks />
      <StatsBar />
      <Testimonials />
      <Pricing />
      <CTASection />
      <Footer />
    </main>
  );
}