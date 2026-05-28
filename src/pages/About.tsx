//src/pages/About.tsx
import React from "react";
import { motion } from "motion/react";
import {
  ShieldCheck,
  Target,
  Users,
  Award,
  HeartHandshake,
  Network,
  Zap,
} from "lucide-react";
import { companyHighlights } from "../data";
import { Helmet } from "react-helmet-async";

export default function About() {
  const values = [
    {
      title: "Symmetrical Speeds",
      description:
        "We deliver true unthrottled unlimited internet. Symmetrical upload and download routes mean absolute reliability for remote operations, cloud tasks, and smart-unit feeds.",
      icon: Zap,
      color: "text-brand-blue",
      bgColor: "bg-brand-blue/10",
    },
    {
      title: "Pure Transparency",
      description:
        "No hidden charges, fair-use volume caps, or sudden rate hikes. We provide honest, fast, and highly reliable connection parameters that match your package choice.",
      icon: ShieldCheck,
      color: "text-brand-orange",
      bgColor: "bg-brand-orange/10",
    },
    {
      title: "Local Technical Experts",
      description:
        "We avoid robotic automatic hotlines. Our localized standby team is based within your region to respond, survey, and install physical support lines in real-time.",
      icon: Users,
      color: "text-brand-blue",
      bgColor: "bg-brand-blue/10",
    },
    {
      title: "Kenyan Sourced & Grown",
      description:
        "Tailored monthly subscription plans starting from KES 1,000/= ensure every local household can comfortably support studies, zoom classes, and digital careers.",
      icon: HeartHandshake,
      color: "text-brand-orange",
      bgColor: "bg-brand-orange/10",
    },
  ];

  const milestones = [
    {
      year: "2023",
      title: "The Genesis",
      description:
        "Founded in Nairobi with a simple pilot project of 50 subscribers, aimed at breaking the monopoly of over-throttled, highly expensive local ISP lines.",
    },
    {
      year: "2024",
      title: "Optic Backbone Upgrades",
      description:
        "Transitioned 100% of our backbone infrastructure into dual-redundant ring network fiber, dramatically elevating service stability to 99.9% uptime.",
    },
    {
      year: "2025",
      title: "50+ Estates Connected",
      description:
        "Expanded drop ports to Thika, Eldoret, and major Nairobi suburbs, registering over 10,000 concurrent household clients on our billing engine.",
    },
    {
      year: "2026",
      title: "Next-Gen Symmetrical Speeds",
      description:
        "Introduced advanced gamer plans and optimized corporate backup drops, pushing active subscriber counts beyond 15,000 happy nodes.",
    },
  ];

  return (
    <React.Fragment>
       <Helmet>
        {/* Primary Meta Tags */}
        <title>
          About Instant Net Ltd - Kenya's Premier Unlimited Fiber ISP | Our
          Story & Mission
        </title>
        <meta
          name="title"
          content="About Instant Net Ltd - Kenya's Premier Unlimited Fiber ISP | Our Story & Mission"
        />
        <meta
          name="description"
          content="Learn about Instant Net Ltd, Kenya's fastest-growing unlimited fiber internet provider. 15,000+ subscribers, 99.9% uptime, symmetrical speeds from KES 1,000/month. Founded 2023, serving 50+ estates nationwide."
        />
        <meta
          name="keywords"
          content="about Instant Net, ISP company Kenya, fiber internet provider Kenya, Kenyan ISP story, unlimited internet Kenya, best ISP Kenya, internet service provider Tala, Kangundo internet, broadband company Kenya"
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
        <meta name="geo.placename" content="Tala, Kenya" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://instantnet.co.ke/about" />

        {/* Alternate language versions */}
        <link
          rel="alternate"
          href="https://instantnet.co.ke/about"
          hrefLang="en-KE"
        />
        <link
          rel="alternate"
          href="https://instantnet.co.ke/kuhusu"
          hrefLang="sw"
        />

        {/* Open Graph / Facebook / LinkedIn */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://instantnet.co.ke/about" />
        <meta
          property="og:title"
          content="About Instant Net Ltd - Kenya's Unlimited Fiber Internet ISP"
        />
        <meta
          property="og:description"
          content="Since 2023, Instant Net Ltd has connected 15,000+ Kenyan households with truly unlimited symmetrical fiber internet. No data caps, 99.9% uptime, free installation. Learn our story."
        />
        <meta
          property="og:image"
          content="https://instantnet.co.ke/assets/about-og-image.jpg"
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="Instant Net Ltd - About Our Fiber Internet ISP Company"
        />
        <meta property="og:site_name" content="Instant Net Ltd" />
        <meta property="og:locale" content="en_KE" />
        <meta property="og:locale:alternate" content="sw_KE" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://instantnet.co.ke/about" />
        <meta
          name="twitter:title"
          content="About Instant Net Ltd - Kenya's Unlimited Fiber ISP"
        />
        <meta
          name="twitter:description"
          content="Kenya's fastest-growing unlimited fiber internet provider. 15,000+ subscribers, 50+ estates, 99.9% uptime. Founded 2023."
        />
        <meta
          name="twitter:image"
          content="https://instantnet.co.ke/assets/about-twitter-image.jpg"
        />
        <meta name="twitter:site" content="@instantnetke" />
        <meta name="twitter:creator" content="@instantnetke" />

        {/* Schema.org markup for Google+ */}
        <meta
          itemProp="name"
          content="About Instant Net Ltd - Unlimited Fiber Internet ISP Kenya"
        />
        <meta
          itemProp="description"
          content="Learn about Instant Net Ltd: 15,000+ subscribers, 50+ estates, 99.9% uptime. Truly unlimited symmetrical fiber internet since 2023."
        />
        <meta
          itemProp="image"
          content="https://instantnet.co.ke/assets/about-schema-image.jpg"
        />

        {/* Business & Organization Schema (will be complemented by JSON-LD) */}
        <meta name="business:contact_data:country" content="Kenya" />
        <meta name="business:contact_data:phone" content="+254757866131" />
        <meta
          name="business:contact_data:website"
          content="https://instantnet.co.ke"
        />
        <meta name="business:contact_data:founding_year" content="2023" />
        <meta name="business:contact_data:employee_count" content="50+" />

        {/* Additional About-specific meta */}
        <meta name="founding-date" content="2023" />
        <meta name="number-of-customers" content="15000+" />
        <meta
          name="service-area"
          content="Nairobi, Thika, Eldoret, Tala, Kangundo, Nguluni"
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
        <meta name="apple-mobile-web-app-title" content="Instant Net - About" />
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
        <link rel="dns-prefetch" href="//fonts.googleapis.com" />
        <link rel="dns-prefetch" href="//fonts.gstatic.com" />
        {/* Robots additional directives */}
        <meta name="googlebot-news" content="index, follow" />
        <meta name="YahooSeeker" content="index, follow" />
        <meta name="bingbot" content="index, follow" />
      </Helmet>
      <div className="relative pt-24 pb-20 min-h-screen bg-brand-light text-brand-dark overflow-hidden grid-pattern">
        {/* Decorative brand overlays */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* 1. HERO STORY BRIEF */}
          <section className="py-12 border-b border-zinc-200">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
                <span className="text-xs font-mono font-black tracking-widest text-brand-orange bg-white px-3.5 py-1.5 rounded-full border border-zinc-200 shadow-sm uppercase">
                  Our Story & Vision
                </span>
                <h1 className="text-4xl sm:text-5xl font-black text-brand-blue leading-tight font-sans">
                  Fast & Stable <br />
                  Broadband for Every <br />
                  <span className="bg-linear-to-r from-brand-blue to-brand-orange bg-clip-text text-transparent">
                    Kenyan Territory
                  </span>
                </h1>
                <p className="text-zinc-650 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto lg:mx-0">
                  At **Instant Net Ltd**, we launched our pilot with a
                  transparent, uncompromising goal: to solve the sluggish speed
                  bottlenecks, arbitrary volume limits, and steep costs that
                  previously held back digital workers, students, gamers, and
                  local SMEs across Kenya.
                </p>
                <p className="text-zinc-650 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto lg:mx-0">
                  We design our own physical layout grids, prioritizing
                  symmetrical bandwidth pathways, redundant transmission gear,
                  and clean, clutter-free physical drop layouts. We don't just
                  sell megabits—we wire up a reliable digital future.
                </p>
              </div>

              <div className="lg:col-span-6 relative">
                <div className="p-8 rounded-3xl bg-white border border-zinc-200 shadow-xl relative overflow-hidden text-brand-dark">
                  {/* Visual decoration */}
                  <Network className="w-16 h-16 text-brand-blue/10 absolute -right-2 -bottom-2" />

                  <h3 className="text-brand-orange text-xs font-black font-mono uppercase tracking-widest bg-zinc-50 border border-zinc-150 py-1 px-3.5 rounded-full inline-block">
                    Our Core Policy
                  </h3>
                  <p className="text-zinc-700 text-xs sm:text-sm leading-relaxed mt-5 italic font-sans font-medium">
                    "To democratize unthrottled, ultra-reliable network
                    pipelines across Kenyan suburbs, giving families, student
                    units, and businesses the robust connections they deserve on
                    a simple, dependable ISP platform."
                  </p>

                  <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-zinc-150">
                    <div>
                      <span className="text-3xl font-black text-brand-blue block leading-none">
                        15,000+
                      </span>
                      <span className="text-zinc-500 text-[10px] uppercase tracking-widest font-mono font-bold block mt-1">
                        Concurrents
                      </span>
                    </div>
                    <div>
                      <span className="text-3xl font-black text-brand-orange block leading-none">
                        99.9%
                      </span>
                      <span className="text-zinc-500 text-[10px] uppercase tracking-widest font-mono font-bold block mt-1">
                        Uptime SLA
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. VALUES GRID - WHITE CARDS ON LIGHT GRAY */}
          <section className="py-20">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-mono font-black tracking-widest text-brand-orange uppercase bg-white px-3 py-1.5 rounded-full border border-zinc-200 shadow-sm">
                Values & Ethics
              </span>
              <h2 className="text-3xl font-black text-brand-blue mt-4 leading-tight font-sans">
                Our Non-Negotiable Operating Pillars
              </h2>
              <p className="text-zinc-500 text-xs sm:text-xs mt-3 max-w-md mx-auto font-sans leading-relaxed">
                How we lay down our fiber runs, secure hardware drops, and
                optimize our routing ports for a healthy network.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((val, idx) => {
                const IconComponent = val.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white border border-zinc-200/65 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex gap-5 text-brand-dark"
                  >
                    <div
                      className={`p-3 shrink-0 rounded-xl ${val.bgColor} w-12 h-12 flex items-center justify-center border border-zinc-100`}
                    >
                      <IconComponent className={`w-5 h-5 ${val.color}`} />
                    </div>
                    <div className="space-y-1.5 font-sans">
                      <h3 className="text-brand-blue text-base font-black tracking-tight">
                        {val.title}
                      </h3>
                      <p className="text-zinc-500 text-xs sm:text-xs leading-relaxed font-medium">
                        {val.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 3. DYNAMIC MILESTONE STORY SECTION - WHITE CARD BOX WITH TIMELINE */}
          <section className="py-20 border border-zinc-200 bg-white shadow-xl rounded-3xl p-8 sm:p-12 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-brand-blue/2 rounded-full blur-3xl pointer-events-none" />

            <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
              <span className="text-xs font-mono font-black tracking-widest text-brand-orange uppercase bg-zinc-50 px-3 py-1.5 rounded-full border border-zinc-200 shadow-sm">
                Growth Chronology
              </span>
              <h2 className="text-3xl font-black text-brand-blue mt-4 font-sans leading-tight">
                Expanded Grid Coverage
              </h2>
              <p className="text-zinc-500 text-xs sm:text-xs mt-3 font-sans leading-relaxed max-w-md mx-auto">
                From a single neighborhood fiber stack to an robust,
                dual-network ring feeding households in multiple major
                sub-regions.
              </p>
            </div>

            {/* Timeline Nodes */}
            <div className="relative max-w-4xl mx-auto border-l border-zinc-200 space-y-12 pl-6 sm:pl-10 relative z-10">
              {milestones.map((mil, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="relative"
                >
                  {/* Visual marker dot */}
                  <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 flex h-4.5 w-4.5 rounded-full bg-white border-2 border-brand-blue justify-center items-center">
                    <div className="h-2 w-2 rounded-full bg-brand-orange" />
                  </div>

                  <div className="space-y-2 font-sans">
                    <span className="inline-block px-3 py-0.5 bg-brand-orange/10 text-brand-orange rounded-full text-[10px] font-mono font-black uppercase tracking-wider leading-none">
                      {mil.year}
                    </span>
                    <h4 className="text-lg font-black text-brand-blue pt-1 leading-none">
                      {mil.title}
                    </h4>
                    <p className="text-zinc-500 text-xs sm:text-xs leading-relaxed max-w-2xl font-medium">
                      {mil.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </React.Fragment>
  );
}
