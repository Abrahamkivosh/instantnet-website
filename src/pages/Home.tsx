import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import {
  Wifi,
  Zap,
  Infinity as InfinityIcon,
  PhoneCall,
  Activity,
  ChevronRight,
  Headset,
  Coins,
  CheckCircle2,
  Cpu,
  Star,
  Layers,
  Sparkles,
} from "lucide-react";
import {
  packagesData,
  featuresData,
  testimonialsData,
  companyHighlights,
} from "../data";
import PackageCard from "../components/PackageCard";
import { Helmet } from "react-helmet-async";

export default function Home() {
  const [activeSpeed, setActiveSpeed] = useState(20);
  const [simulatedPing, setSimulatedPing] = useState(12);

  // Quick simulated interactive ping generator for the tech vibe
  useEffect(() => {
    const interval = setInterval(() => {
      setSimulatedPing(Math.floor(Math.random() * 4) + 11);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // Filter 3 popular packages for the Teaser Grid (e.g. 10mbps, 20mbps, 50mbps)
  const featuresTeaser = packagesData.filter(
    (p) => p.speed === 10 || p.speed === 20 || p.speed === 50,
  );

  return (
    <React.Fragment>
      <Helmet>
        {/* Primary Meta Tags */}
        <title>
          Instant Net Ltd - Fastest Unlimited Fiber Internet ISP in Kenya | 5-50
          Mbps Plans
        </title>
        <meta
          name="title"
          content="Instant Net Ltd - Fastest Unlimited Fiber Internet ISP in Kenya | 5-50 Mbps Plans"
        />
        <meta
          name="description"
          content="Get truly unlimited symmetrical fiber internet in Kenya from KES 1,000/month. No data caps, no throttling, 99.9% uptime. Free installation & router. 5-50 Mbps plans available."
        />
        <meta
          name="keywords"
          content="fiber internet Kenya, unlimited internet Kenya, ISP Kenya, home WiFi Tala, business internet Kenya, symmetrical fiber, no data cap internet, Tala fiber, kangundo internet, Katine WiFi, best ISP Tala, affordable internet Kenya"
        />
        <meta name="author" content="Instant Net Ltd" />
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large"
        />
        <meta name="googlebot" content="index, follow" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="distribution" content="global" />
        <meta name="rating" content="General" />
        <meta name="geo.region" content="KE" />
        <meta name="geo.placename" content="Tala" />
        <meta name="geo.position" content="-1.267155;37.317552" />
        <meta name="ICBM" content="-1.267155, 37.317552" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://instantnet.co.ke" />

        {/* Alternate language versions */}
        <link
          rel="alternate"
          href="https://instantnet.co.ke"
          hrefLang="en-KE"
        />

        {/* Open Graph / Facebook / LinkedIn */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://instantnet.co.ke" />
        <meta
          property="og:title"
          content="Instant Net Ltd - Unlimited Fiber Internet ISP Kenya | From KES 1,000/month"
        />
        <meta
          property="og:description"
          content="Experience truly unlimited symmetrical fiber internet in Kenya. No data caps, no throttling, 99.9% uptime. Free installation & router included. Serving Tala, Nguluni & Kangundo ."
        />
        <meta
          property="og:image"
          content="https://instantnet.co.ke/og-image.jpg"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Instant Net Ltd - Symmetrical Unlimited Fiber Internet Plans"
        />
        <meta property="og:site_name" content="Instant Net Ltd" />
        <meta property="og:locale" content="en_KE" />
        <meta property="og:locale:alternate" content="sw_KE" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://instantnet.co.ke" />
        <meta
          name="twitter:title"
          content="Instant Net Ltd - Unlimited Fiber Internet ISP Kenya"
        />
        <meta
          name="twitter:description"
          content="Get truly unlimited symmetrical fiber internet from KES 1,000/month. No data caps, free installation. 99.9% uptime guaranteed."
        />
        <meta
          name="twitter:image"
          content="https://instantnet.co.ke/assets/logo.jpeg"
        />
        <meta name="twitter:site" content="@instantnetke" />
        <meta name="twitter:creator" content="@instantnetke" />

        {/* WhatsApp / Telegram / Signal (uses Open Graph) */}

        {/* Schema.org markup for Google+ */}
        <meta
          itemProp="name"
          content="Instant Net Ltd - Unlimited Fiber Internet ISP Kenya"
        />
        <meta
          itemProp="description"
          content="Truly unlimited symmetrical fiber internet in Kenya. No data caps, no throttling. 5-50 Mbps plans from KES 1,000/month. Free installation & router."
        />
        <meta
          itemProp="image"
          content="https://instantnet.co.ke/assets/logo.jpeg"
        />

        {/* Mobile & Viewport */}
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, viewport-fit=cover"
        />
        <meta name="theme-color" content="#174A8B" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="apple-mobile-web-app-title" content="Instant Net" />
        <meta name="format-detection" content="telephone=yes" />
        <meta name="HandheldFriendly" content="True" />

        {/* PWA / Web App */}
        <link rel="manifest" href="/manifest.json" />
        <meta name="mobile-web-app-capable" content="yes" />

        {/* Favicon & App Icons */}
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/assets/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/assets/favicon-16x16.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/assets/apple-touch-icon.png"
        />
        <link
          rel="mask-icon"
          href="/assets/safari-pinned-tab.svg"
          color="#174A8B"
        />

        {/* Preconnect for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        {/* DNS Prefetch */}
        <link rel="dns-prefetch" href="//instantnet.co.ke" />
        <link rel="dns-prefetch" href="//api.instantnet.co.ke" />

        {/* Business specific */}
        <meta name="business:contact_data:country" content="Kenya" />
        <meta name="business:contact_data:phone" content="+254757866131" />
        <meta
          name="business:contact_data:website"
          content="https://instantnet.co.ke"
        />

        {/* Price and availability */}
        <meta name="price" content="1000" />
        <meta name="price:currency" content="KES" />
        <meta name="price:interval" content="month" />
        <meta name="availability" content="in_stock" />

        {/* Content Security Policy (optional but recommended) */}
        <meta
          http-equiv="Content-Security-Policy"
          content="upgrade-insecure-requests"
        />

        {/* Robots additional directives */}
        <meta name="googlebot-news" content="index, follow" />
        <meta name="YahooSeeker" content="index, follow" />
        <meta name="bingbot" content="index, follow" />
      </Helmet>

      <div className="relative pt-16 overflow-hidden min-h-screen bg-brand-light text-brand-dark">
        {/* 1. HERO SECTION - BLUE GRADIENT WITH HIGH-CONTRAST AND ILLUSTRATIONS */}
        <section className="relative py-20 lg:py-28 bg-linear-to-br from-brand-blue via-[#0f3463] to-[#0a2240] text-white overflow-hidden border-b-4 border-brand-orange">
          {/* Subtle background graphics */}
          <div className="absolute inset-0 grid-pattern opacity-10 pointer-events-none" />
          <div className="absolute top-1/4 right-1/4 w-125 h-125 rounded-full bg-brand-orange/10 blur-3xl pointer-events-none" />
          <div className="absolute bottom-10 left-10 w-75 h-75 rounded-full bg-white/5 blur-3xl pointer-events-none" />

          {/* Floating background wifi rings */}
          <div className="absolute right-12 top-24 opacity-10 animate-pulse pointer-events-none hidden lg:block">
            <svg
              className="w-80 h-80 text-white"
              fill="none"
              viewBox="0 0 100 100"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <circle cx="50" cy="50" r="10" />
              <path d="M 35 35 A 20 20 0 0 1 65 35" />
              <path d="M 25 25 A 35 35 0 0 1 75 25" />
              <path d="M 15 15 A 50 50 0 0 1 85 15" strokeDasharray="5 5" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column Content */}
              <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-mono font-bold text-white uppercase tracking-widest mx-auto lg:mx-0 shadow-md"
                >
                  <span className="flex h-2.5 w-2.5 rounded-full bg-brand-orange animate-ping shrink-0" />
                  <span>Now Expanding Nationwide / Symmetrical Fiber</span>
                </motion.div>

                {/* Title & Tagline */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight font-sans text-white"
                >
                  Next-Gen Symmetrical <br />
                  <span className="bg-linear-to-r from-white via-white to-brand-orange-light bg-clip-text text-transparent">
                    Unlimited Fiber
                  </span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-zinc-200 text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans"
                >
                  Experience ultra-reliable speeds, zero throttling, and real
                  24/7 engineering back-ups. Elevate your local streaming, smart
                  devices, lag-free gaming, and business with InstantNet LTD.
                </motion.p>

                {/* Bullet Quick Specs */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-3 pt-2 text-xs text-zinc-100 font-mono tracking-widest"
                >
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4.5 h-4.5 text-brand-orange" />
                    <span>Licensed ISP</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4.5 h-4.5 text-brand-orange" />
                    <span>Truly Unlimited Usage</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4.5 h-4.5 text-brand-orange" />
                    <span>Free Dualband Gigabit ONU Router</span>
                  </div>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                  className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
                >
                  <Link
                    to="/packages"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-black uppercase tracking-widest text-white bg-brand-orange rounded-xl hover:bg-brand-orange/90 shadow-lg hover:shadow-[#E3702D]/20 hover:-translate-y-0.5 transition-all cursor-pointer font-sans"
                  >
                    <Zap className="w-4.5 h-4.5 fill-current text-white" />
                    <span>Browse speed plans</span>
                  </Link>

                  <a
                    href="tel:0757866131"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-mono font-bold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl transition-all cursor-pointer"
                  >
                    <PhoneCall className="w-4 h-4 text-brand-orange animate-bounce mr-1" />
                    <span>Direct Hotline: 0757-866-131</span>
                  </a>
                </motion.div>
              </div>

              {/* Right Column Interactive Dial Mockup */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="lg:col-span-5 relative"
              >
                {/* Glassmorphic border box */}
                <div className="relative mx-auto max-w-[390px] sm:max-w-[430px] rounded-3xl bg-white/10 border border-white/10 p-6 sm:p-8 backdrop-blur-md shadow-2xl">
                  {/* Speed test header */}
                  <div className="flex items-center justify-between mb-8 pb-3 border-b border-white/10 relative z-10">
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-brand-orange animate-pulse" />
                      <span className="text-xs font-mono uppercase tracking-widest text-white font-bold">
                        Speed Estimator
                      </span>
                    </div>
                    <div className="px-2.5 py-0.5 rounded bg-brand-orange/25 border border-brand-orange/35 text-[9px] font-mono font-bold text-brand-orange">
                      FIBER TO THE HOME
                    </div>
                  </div>

                  {/* Animated Speed Dial Circular display */}
                  <div className="relative flex flex-col items-center justify-center py-4  z-10">
                    <div className="w-44 h-44 rounded-full border-4 border-white/10 flex flex-col items-center justify-center relative overflow-hidden bg-[#0e2d56]/60 shadow-inner">
                      {/* Glowing active center aura */}
                      <div className="absolute inset-0 bg-brand-orange/10 filter blur-md animate-pulse" />

                      <span className="text-zinc-300 text-[10px] uppercase font-mono tracking-widest font-black">
                        ESTIMATED
                      </span>
                      <span className="text-5xl font-black text-white font-sans tracking-tight block">
                        {activeSpeed}
                      </span>
                      <span className="text-brand-orange text-xs font-bold font-mono tracking-wider mt-0.5">
                        MBPS SYMMETRICAL
                      </span>

                      {/* Ping stats at bottom of dial */}
                      <div className="mt-2.5 px-3 py-1 rounded-full bg-black/40 border border-white/10 flex items-center gap-1.5 text-[10px] font-mono text-zinc-100">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-ping" />
                        <span>Ping: {simulatedPing}ms</span>
                      </div>
                    </div>

                    {/* Dial pointer overlay decoration */}
                    <div className="absolute top-1/2 left-1/2 -ml-22 w-44 h-44 pointer-events-none transform -rotate-45 block">
                      <div className="w-2 h-2 rounded-full bg-brand-orange absolute top-0 left-1/2 -translate-x-1/2 shadow-lg shadow-[#E3702D]" />
                    </div>
                  </div>

                  {/* Speed Selector Slider (Live Interactive element) */}
                  <div className="mt-8 space-y-3 relative z-10">
                    <div className="flex items-center justify-between text-xs text-zinc-200 font-mono font-bold">
                      <span>Adjust Custom Bandwidth:</span>
                      <span className="text-brand-orange-light font-sans text-sm font-black">
                        {activeSpeed} Mbps Plan
                      </span>
                    </div>

                    {/* Slider */}
                    <input
                      type="range"
                      min="5"
                      max="50"
                      step="5"
                      value={activeSpeed}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        const snapSpeeds = [5, 10, 15, 20, 30, 40, 50];
                        const closest = snapSpeeds.reduce((prev, curr) =>
                          Math.abs(curr - val) < Math.abs(prev - val)
                            ? curr
                            : prev,
                        );
                        setActiveSpeed(closest);
                      }}
                      className="w-full h-1.5 bg-white/20 rounded-lg appearance-none cursor-ew-resize accent-[#E3702D] focus:outline-none"
                    />
                    <div className="flex justify-between text-[9px] text-zinc-300 font-mono font-bold">
                      <span>5 Mbps</span>
                      <span>15 Mbps</span>
                      <span>25 Mbps</span>
                      <span>35 Mbps</span>
                      <span>50 Mbps</span>
                    </div>
                  </div>

                  {/* Instant pricing estimate card */}
                  <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between relative z-10">
                    <div>
                      <span className="text-[10px] text-zinc-300 block uppercase font-mono font-extrabold">
                        Monthly Rate
                      </span>
                      <span className="text-xl font-black text-brand-orange-light font-mono">
                        KES{" "}
                        {packagesData
                          .find((p) => p.speed === activeSpeed)
                          ?.price.toLocaleString()}
                        /=
                      </span>
                    </div>
                    <Link
                      to={`/contact?plan=${activeSpeed}mbps`}
                      className="px-4 py-2 bg-brand-orange hover:bg-white text-white hover:text-brand-blue rounded-lg text-xs font-black uppercase tracking-wider transition-all flex items-center gap-1 shadow-sm"
                    >
                      <span>Request Survey</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. HIGHLIGHTS / STATS STRIP - LIGHT GRAY AND WHITE */}
        <section className="relative py-14 bg-white border-b border-zinc-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {companyHighlights.map((stat, sIdx) => (
                <div key={sIdx} className="text-center group">
                  <p className="text-3.5xl sm:text-4.5xl font-black text-brand-blue tracking-tight font-sans transition-transform duration-300 group-hover:scale-105">
                    {stat.value}
                  </p>
                  <div className="h-1 w-10 bg-brand-orange mx-auto my-2.5 rounded-full" />
                  <p className="text-zinc-500 text-xs sm:text-xs font-black uppercase tracking-widest font-mono">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. CORE BENEFITS SECTION ("WHY CHOOSE US") - ALTERNATING GRAY background/#F2F2F2 with WHITE rounded cards */}
        <section className="py-20 bg-brand-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs font-mono font-black tracking-widest text-brand-orange uppercase bg-white px-3 py-1.5 rounded-full border border-zinc-200">
                CORE ISP ADVANTAGES
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue mt-4 leading-tight">
                A Fiber & Wireless Network Built for Modern Reliability
              </h2>
              <p className="text-zinc-650 text-xs sm:text-sm mt-3 max-w-xl mx-auto font-sans">
                We focus on delivering high-capacity infrastructure, zero hidden
                limits, and localized standby personnel.
              </p>
            </div>

            {/* Features Grid - Clean White Cards with Soft Shadows */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuresData.map((feat, fIdx) => {
                const getIcon = (name: string) => {
                  switch (name) {
                    case "zap":
                      return (
                        <Zap
                          className="w-5 h-5 text-white"
                          fill="currentColor"
                        />
                      );
                    case "infinity":
                      return <InfinityIcon className="w-5 h-5 text-white" />;
                    case "shield":
                      return <CheckCircle2 className="w-5 h-5 text-white" />;
                    case "coins":
                      return <Coins className="w-5 h-5 text-white" />;
                    case "headset":
                      return <Headset className="w-5 h-5 text-white" />;
                    case "wrench":
                      return <Cpu className="w-5 h-5 text-white" />;
                    default:
                      return <Wifi className="w-5 h-5 text-white" />;
                  }
                };

                return (
                  <motion.div
                    key={feat.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: fIdx * 0.05 }}
                    className="p-6 rounded-2xl bg-white border border-zinc-200/60 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all text-brand-dark"
                  >
                    <div className="p-3 w-11 h-11 rounded-xl bg-brand-blue flex items-center justify-center mb-5 shadow-sm">
                      {getIcon(feat.iconName)}
                    </div>
                    <h3 className="text-lg font-extrabold text-brand-blue tracking-tight">
                      {feat.title}
                    </h3>
                    <p className="text-zinc-500 text-xs leading-relaxed mt-2.5">
                      {feat.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. PLAN PREVIEW SECTION - WHITE BACKGROUND */}
        <section className="py-20 bg-white border-t border-b border-zinc-200 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Header row */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div>
                <span className="text-xs font-mono font-black tracking-widest text-brand-orange uppercase bg-zinc-50 px-3 py-1.5 rounded-full border border-zinc-200">
                  RECOMMENDED SPEEDS
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-blue mt-3 leading-tight">
                  Featured Connectivity Plans
                </h2>
                <p className="text-zinc-500 text-xs sm:text-sm mt-2 max-w-xl font-sans">
                  Ready to transform your surfing experience? Connect with elite
                  symmetrical plans tailored for local households and priority
                  organizations.
                </p>
              </div>
              <Link
                to="/packages"
                className="inline-flex items-center gap-1.5 px-6 py-3 bg-brand-blue/5 hover:bg-brand-blue hover:text-white text-brand-blue border border-brand-blue/20 rounded-xl font-black font-sans text-xs uppercase tracking-widest transition-all"
              >
                <span>Explore All Plans</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Cards display - uses customized white PackageCards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuresTeaser.map((plan, index) => (
                <PackageCard key={plan.id} plan={plan} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* 5. TESTIMONIALS SECTION - ALTERNATING GRAY background_#F2F2F2 with WHITE rounded cards */}
        <section className="py-20 bg-brand-light">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-mono font-black tracking-widest text-brand-orange uppercase bg-white px-3 py-1.5 rounded-full border border-zinc-200">
                PEOPLE FIRST
              </span>
              <h2 className="text-3xl font-extrabold text-brand-blue mt-3 font-sans">
                Endorsed by Kenyan Homeowners & Enterprises
              </h2>
              <p className="text-zinc-500 text-xs sm:text-sm mt-2 font-sans">
                Read real-time performance feedback directly from active
                subscribers inside regional suburbs.
              </p>
            </div>

            {/* Testimonial grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonialsData.map((test, index) => (
                <motion.div
                  key={test.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="p-6 rounded-2xl bg-white border border-zinc-200/80 shadow-sm relative flex flex-col justify-between"
                >
                  <div>
                    {/* Stars rating with Accent Orange Theme */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(test.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-4.5 h-4.5 text-brand-orange fill-[#E3702D]"
                        />
                      ))}
                    </div>

                    <p className="text-brand-dark text-xs sm:text-sm leading-relaxed italic font-sans font-medium">
                      "{test.comment}"
                    </p>
                  </div>

                  <div className="pt-5 border-t border-zinc-150 mt-5 flex items-center justify-between font-sans">
                    <div>
                      <h4 className="text-sm font-black text-brand-blue leading-none">
                        {test.name}
                      </h4>
                      <p className="text-zinc-400 text-[10px] font-mono leading-normal mt-1.5 font-bold uppercase">
                        {test.location}
                      </p>
                    </div>
                    <span className="text-[10px] bg-brand-blue/5 border border-brand-blue/20 text-brand-blue px-3.5 py-0.5 rounded font-mono font-black">
                      {test.packageUsed}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. BIG CTA BLOCK - DEEP BLUE GRADIENT WITH ACCENT ORANGE ACTION BUTTON */}
        <section className="py-20 relative bg-white overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <div className="p-8 sm:p-14 rounded-3xl bg-linear-to-br from-brand-blue to-[#0e2d56] text-white shadow-2xl border-b-4 border-brand-orange max-w-4xl mx-auto space-y-6">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-2 text-white shadow-inner animate-bounce">
                <Sparkles
                  className="w-6 h-6 text-brand-orange-light"
                  fill="currentColor"
                />
              </div>

              <span className="text-xs font-mono font-bold tracking-widest text-brand-orange-light uppercase">
                IMPROVISED BROADBAND
              </span>
              <h2 className="text-3xl sm:text-4xl font-black font-sans leading-tight">
                Ready to Secure Premium Symmetrical Speed?
              </h2>
              <p className="text-zinc-200 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
                Join thousands of happy users hooked up with stable connections.
                Our technicians are tidily managed, our support line response is
                rapid, and our prices are unmatched.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                <Link
                  to="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-black uppercase tracking-widest text-white bg-brand-orange rounded-xl hover:bg-white hover:text-brand-blue shadow-lg hover:shadow-white/10 transition-all font-sans cursor-pointer"
                >
                  <span>Request Connection Drop</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>

                <a
                  href="tel:0757866131"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 text-xs font-mono font-bold text-white bg-white/10 hover:bg-white/15 border border-white/20 rounded-xl transition-all cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-brand-orange animate-pulse" />
                  <span>Operator Support: 0757-866-131</span>
                </a>
              </div>

              <p className="text-[10px] text-zinc-300 pt-2 font-mono">
                ★ Standard installation survey is certified free! Routers remain
                property of InstantNet LTD under active subscription term.
              </p>
            </div>
          </div>
        </section>
      </div>
    </React.Fragment>
  );
}
