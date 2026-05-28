//src/pages/Contact.tsx
import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  ShieldCheck,
  User,
  MessageSquare,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Helmet } from "react-helmet-async";

export default function Contact() {
  const [searchParams] = useSearchParams();
  const requestedPlan = searchParams.get("plan");

  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  // UI States
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [serverError, setServerError] = useState("");

  // FAQ Accordion State
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setExpandedFaqIndex(expandedFaqIndex === index ? null : index);
  };

  const faqItems = [
    {
      question:
        "How long does physical fiber installation and network activation take?",
      answer:
        "Our specialized crew typically activates connections within 24 hours (and often same-day) following a successful physical survey check in our covered zones. Our fiber technician lays the hardware drop, installs the indoor termination box, checks signal levels, and sets up your ONT wireless gateway in a single swift visit.",
    },
    {
      question: "Who owns the ONT optical fiber router equipment?",
      answer:
        "Instant Net Ltd provides and retains ownership of the high-speed fiber ONT router during your active subscription service. We provide full setup, over-the-air security patches, and instant hardware replacements at zero rental or maintenance cost.",
    },
    {
      question:
        "Are your fiber subscription levels truly symmetrical and unlimited?",
      answer:
        "Absolutely. All Instant Net packages feature symmetrical bandwidth allocations, translating to identical high velocities for downloading and uploading. We enforce zero hidden Fair Use Policies (FUP), data caps, or monthly throttle targets.",
    },
    {
      question: "What physical areas are currently connected by Instant Net?",
      answer:
        "We are actively expanding across Nairobi CBD, major high-density apartment blocks, corporate office complexes, and selected residential estates. Submit a physical address through our check form, and our layout surveyor will run a feasibility check free of charge.",
    },
    {
      question: "How do subscriptions renew and what are the payment options?",
      answer:
        "We offer seamless payments through M-Pesa channels, secure direct electronic bank transfers, or credit card portals. Upon billing clearance, our system instantly triggers automated service renewed confirmation and generates official digital receipts.",
    },
  ];

  // Pre-fill message on component load if plan query parameter exists
  useEffect(() => {
    if (requestedPlan) {
      setMessage(
        `Hi Instant Net Ltd, I am extremely interested in getting connected to your fast, unlimited ${requestedPlan} symmetrical fiber plan. Please reach out to me for a physical site survey and fiber installation drop.`,
      );
    }
  }, [requestedPlan]);

  // Client-Side Validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = "Full Name is required.";
    }

    if (!email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please supply a valid email address.";
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^(\+?254|0)[17]\d{8}$/.test(phone.replace(/\s+/g, ""))) {
      // Kenya phone matches standard format: e.g. 0757866131 or +254 757 866 131
      newErrors.phone = "Provide a valid Kenyan number (e.g., 0757-866-131).";
    }

    if (!message.trim()) {
      newErrors.message = "Please write a short message or request.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Async FormSubmit.co AJAX Post
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      // FormSubmit.co supports direct AJAX JSON submission at this endpoint:
      const response = await fetch(
        "https://formsubmit.co/ajax/admin@instantnet.co.ke",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            phone,
            message,
            _subject: requestedPlan
              ? `New Connection Setup: ${requestedPlan}`
              : "New Website Inquiry",
          }),
        },
      );

      if (response.ok) {
        setIsSuccess(true);
        // Clear inputs on success
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      } else {
        throw new Error(
          "Form submission rejected by server gateway. Please try calling us directly.",
        );
      }
    } catch (err: any) {
      console.error(err);
      setServerError(
        err?.message ||
          "Something went wrong while submitting the form. Please call 0757-866-131 directly.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <React.Fragment>
      <Helmet>
  {/* Primary Meta Tags */}
  <title>Contact Instant Net Ltd - Get Unlimited Fiber Internet in Kenya | Free Survey</title>
  <meta name="title" content="Contact Instant Net Ltd - Get Unlimited Fiber Internet in Kenya | Free Survey" />
  <meta name="description" content="Contact Instant Net Ltd for unlimited symmetrical fiber internet in Kenya. Call 0757-866-131, email admin@instantnet.co.ke, or request free site survey. Same-day installation available in Tala, Kangundo, Nairobi & nationwide." />
  <meta name="keywords" content="contact ISP Kenya, fiber internet registration Tala, Internet service provider Kangundo, get connected Kenya, free fiber survey, sign up internet Tala, Instant Net contact, broadband installation Kenya, 0757866131" />
  <meta name="author" content="Instant Net Ltd" />
  <meta name="robots" content="index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large" />
  <meta name="googlebot" content="index, follow" />
  <meta name="language" content="English" />
  <meta name="revisit-after" content="3 days" />
  <meta name="distribution" content="global" />
  <meta name="rating" content="General" />
  <meta name="geo.region" content="KE" />
  <meta name="geo.placename" content="Tala, Kenya" />
  <meta name="geo.position" content="-1.267155;37.317552" />
  <meta name="ICBM" content="-1.267155, 37.317552" />

  {/* Canonical URL */}
  <link rel="canonical" href="https://instantnet.co.ke/contact" />

  {/* Alternate language versions */}
  <link rel="alternate" href="https://instantnet.co.ke/contact" hrefLang="en-KE" />
  <link rel="alternate" href="https://instantnet.co.ke/wasiliana" hrefLang="sw" />

  {/* Open Graph / Facebook / LinkedIn */}
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://instantnet.co.ke/contact" />
  <meta property="og:title" content="Contact Instant Net Ltd - Free Fiber Survey & Installation | Kenya's Unlimited ISP" />
  <meta property="og:description" content="Ready for unlimited symmetrical fiber internet? Call 0757-866-131, email admin@instantnet.co.ke, or submit our form for a free site survey. Same-day installation available. Serving Tala, Kangundo, Nairobi & nationwide." />
  <meta property="og:image" content="https://instantnet.co.ke/assets/contact-og-image.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Contact Instant Net Ltd - Free Fiber Internet Survey & Installation" />
  <meta property="og:site_name" content="Instant Net Ltd" />
  <meta property="og:locale" content="en_KE" />
  <meta property="og:locale:alternate" content="sw_KE" />

  {/* Twitter Card */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:url" content="https://instantnet.co.ke/contact" />
  <meta name="twitter:title" content="Contact Instant Net Ltd - Free Fiber Survey | Kenya's Unlimited ISP" />
  <meta name="twitter:description" content="Get unlimited symmetrical fiber internet in Kenya. Free site survey, same-day installation. Call 0757-866-131 or email admin@instantnet.co.ke." />
  <meta name="twitter:image" content="https://instantnet.co.ke/assets/contact-twitter-image.jpg" />
  <meta name="twitter:site" content="@instantnetke" />
  <meta name="twitter:creator" content="@instantnetke" />

  {/* Schema.org markup for Google+ */}
  <meta itemProp="name" content="Contact Instant Net Ltd - Unlimited Fiber Internet ISP Kenya" />
  <meta itemProp="description" content="Contact us for free fiber survey and same-day installation. Call 0757-866-131 or email admin@instantnet.co.ke. Unlimited symmetrical plans from KES 1,000/month." />
  <meta itemProp="image" content="https://instantnet.co.ke/assets/contact-schema-image.jpg" />

  {/* Business contact specific meta */}
  <meta name="business:contact_data:country" content="Kenya" />
  <meta name="business:contact_data:phone" content="+254757866131" />
  <meta name="business:contact_data:email" content="admin@instantnet.co.ke" />
  <meta name="business:contact_data:website" content="https://instantnet.co.ke" />
  <meta name="business:contact_data:hours" content="24/7" />

  {/* Contact page specific */}
  <meta name="contact:phone_number" content="0757-866-131" />
  <meta name="contact:email" content="admin@instantnet.co.ke" />
  <meta name="contact:address" content="Avenue House, Mama Ngina Street, Nairobi CBD, Kenya" />
  <meta name="contact:response_time" content="Under 1 hour" />
  <meta name="contact:service" content="Free fiber installation survey, same-day connection" />

  {/* Mobile & Viewport */}
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="theme-color" content="#174A8B" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <meta name="apple-mobile-web-app-title" content="Instant Net - Contact" />
  <meta name="format-detection" content="telephone=yes" />
  <meta name="HandheldFriendly" content="True" />

  {/* PWA / Web App */}
  <link rel="manifest" href="/manifest.json" />
  <meta name="mobile-web-app-capable" content="yes" />

  {/* Favicon & App Icons */}
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32x32.png" />
  <link rel="icon" type="image/png" sizes="16x16" href="/assets/favicon-16x16.png" />
  <link rel="apple-touch-icon" sizes="180x180" href="/assets/apple-touch-icon.png" />
  <link rel="mask-icon" href="/assets/safari-pinned-tab.svg" color="#174A8B" />

  {/* Preconnect for performance */}
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

  {/* DNS Prefetch */}
  <link rel="dns-prefetch" href="//instantnet.co.ke" />
  <link rel="dns-prefetch" href="//api.instantnet.co.ke" />
  <link rel="dns-prefetch" href="//formsubmit.co" />

  {/* Robots additional directives */}
  <meta name="googlebot-news" content="index, follow" />
  <meta name="YahooSeeker" content="index, follow" />
  <meta name="bingbot" content="index, follow" />
</Helmet>
     
      <div className="relative pt-24 pb-20 overflow-hidden min-h-screen bg-brand-light text-brand-dark grid-pattern">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* 1. SECTION TITLES */}
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-black tracking-widest text-brand-orange bg-white px-3.5 py-1.5 rounded-full border border-zinc-200 shadow-sm uppercase">
              Get in Touch
            </span>
            <h1 className="text-4xl font-extrabold text-brand-blue mt-4 leading-none font-sans">
              Connect Instantly with Our <br />
              <span className="bg-linear-to-r from-brand-blue to-brand-orange bg-clip-text text-transparent">
                Support & Sales Office
              </span>
            </h1>
            <p className="text-zinc-650 text-xs sm:text-sm mt-3 leading-relaxed">
              Fill out our formal drop-survey request form below, email us, or
              call our hotlines directly. Our localized team responds in
              minutes.
            </p>
          </div>

          {/* 2. CORE INFORMATION + FORM WRAPPER ROW */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8 max-w-6xl mx-auto">
            {/* Left: Contact Info Block */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-2xl bg-white border border-zinc-200 shadow-xl space-y-6">
                <h3 className="text-brand-blue text-base font-black font-sans border-b border-zinc-150 pb-3 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-brand-orange" />
                  Directory Listings
                </h3>

                <div className="space-y-4 font-sans">
                  {/* Phone Card */}
                  <div className="flex gap-4 p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                    <div className="p-3 bg-brand-orange/10 text-brand-orange rounded-xl flex items-center justify-center shrink-0 w-11 h-11 border border-brand-orange/10">
                      <Phone className="w-5 h-5 animate-bounce" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block font-bold">
                        Direct Call Line
                      </span>
                      <a
                        href="tel:0757866131"
                        className="text-brand-blue font-black hover:text-brand-orange transition-colors font-mono"
                      >
                        0757-866-131
                      </a>
                      <span className="text-[10px] text-zinc-400 block mt-0.5 font-bold">
                        24-hour engineering standby line
                      </span>
                    </div>
                  </div>

                  {/* Mail Card */}
                  <div className="flex gap-4 p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                    <div className="p-3 bg-brand-blue/10 text-brand-blue rounded-xl flex items-center justify-center shrink-0 w-11 h-11 border border-brand-blue/10">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block font-bold">
                        Sales & Admin Inbox
                      </span>
                      <a
                        href="mailto:admin@instantnet.co.ke"
                        className="text-brand-blue font-black hover:text-brand-orange transition-colors font-mono"
                      >
                        admin@instantnet.co.ke
                      </a>
                      <span className="text-[10px] text-zinc-400 block mt-0.5 font-bold">
                        Average Response: Under 1 hour
                      </span>
                    </div>
                  </div>

                  {/* Location Card */}
                  <div className="flex gap-4 p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                    <div className="p-3 bg-brand-blue/10 text-brand-blue rounded-xl flex items-center justify-center shrink-0 w-11 h-11 border border-brand-blue/10">
                      <MapPin className="w-5 h-5 text-brand-blue" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block font-bold">
                        Physical Headquarters
                      </span>
                      <p className="text-brand-dark font-black text-sm">
                        Avenue House, Mama Ngina St.
                      </p>
                      <span className="text-[10px] text-zinc-400 block mt-0.5 font-semi">
                        Nairobi CBD, Kenya
                      </span>
                    </div>
                  </div>

                  {/* Clock Card */}
                  <div className="flex gap-4 p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                    <div className="p-3 bg-brand-orange/10 text-brand-orange rounded-xl flex items-center justify-center shrink-0 w-11 h-11 border border-brand-orange/10">
                      <Clock className="w-5 h-5 text-brand-orange" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block font-bold">
                        Operational Timeline
                      </span>
                      <p className="text-brand-dark font-black text-xs font-mono uppercase">
                        24 Hours / 7 Days / 365 Days
                      </p>
                      <span className="text-[10px] text-zinc-400 block mt-0.5 font-semi">
                        On-call dispatch team active
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* SLA check stamp */}
              <div className="p-5 rounded-2xl bg-white border border-zinc-200 shadow-md flex gap-4 items-center">
                <ShieldCheck className="w-8 h-8 text-brand-orange shrink-0" />
                <div className="font-sans">
                  <h4 className="text-brand-blue font-black text-xs font-mono uppercase tracking-wider">
                    Free Network Feasibility Check
                  </h4>
                  <p className="text-zinc-500 text-[11px] font-medium leading-relaxed">
                    Our surveyors test port capabilities in your building free
                    of charge. Absolutely zero invoice generated until speed
                    checks pass.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Contact Form Block */}
            <div className="lg:col-span-7">
              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-zinc-200 shadow-xl relative text-brand-dark">
                <AnimatePresence mode="wait">
                  {!isSuccess ? (
                    /* THE FORM */
                    <motion.form
                      key="contact-form"
                      onSubmit={handleSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-5"
                      noValidate
                    >
                      {requestedPlan && (
                        <div className="p-3 rounded-xl bg-brand-orange/5 border border-brand-orange/20 flex items-center justify-between text-xs text-brand-orange font-sans font-black">
                          <span>
                            Selected Broadband Speeds:{" "}
                            <strong className="uppercase font-mono tracking-widest text-brand-orange">
                              {requestedPlan} Plan
                            </strong>
                          </span>
                          <span className="h-2.5 w-2.5 rounded-full bg-brand-orange animate-ping" />
                        </div>
                      )}

                      {serverError && (
                        <div className="p-4 rounded-xl bg-red-50 border border-red-250 text-red-700 text-xs flex gap-2 items-center font-bold">
                          <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
                          <span>{serverError}</span>
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name input */}
                        <div className="space-y-1.5">
                          <label
                            htmlFor="name-input"
                            className="text-xs text-zinc-650 font-mono font-bold flex items-center gap-1.5"
                          >
                            <User className="w-3.5 h-3.5 text-brand-blue" />
                            <span>Full Name</span>
                          </label>
                          <input
                            id="name-input"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your Name (e.g. Dennis Omanga)"
                            className={`w-full bg-zinc-50 border rounded-xl px-4 py-3 leading-none text-sm text-brand-dark focus:outline-none focus:ring-2 placeholder-zinc-400 transition-colors ${
                              errors.name
                                ? "border-red-500 focus:ring-red-500/20"
                                : "border-zinc-200 focus:ring-brand-blue/30 hover:border-zinc-350"
                            }`}
                          />
                          {errors.name && (
                            <p className="text-red-500 text-[10px] font-mono font-bold">
                              {errors.name}
                            </p>
                          )}
                        </div>

                        {/* Phone input */}
                        <div className="space-y-1.5">
                          <label
                            htmlFor="phone-input"
                            className="text-xs text-zinc-650 font-mono font-bold flex items-center gap-1.5"
                          >
                            <Phone className="w-3.5 h-3.5 text-brand-orange" />
                            <span>M-Pesa / Phone Number</span>
                          </label>
                          <input
                            id="phone-input"
                            type="text"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="0757-866-131"
                            className={`w-full bg-zinc-50 border rounded-xl px-4 py-3 leading-none text-sm text-brand-dark focus:outline-none focus:ring-2 placeholder-zinc-400 transition-colors ${
                              errors.phone
                                ? "border-red-500 focus:ring-red-500/20"
                                : "border-zinc-200 focus:ring-brand-orange/30 hover:border-zinc-350"
                            }`}
                          />
                          {errors.phone && (
                            <p className="text-red-500 text-[10px] font-mono font-bold">
                              {errors.phone}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Email input */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="email-input"
                          className="text-xs text-zinc-650 font-mono font-bold flex items-center gap-1.5"
                        >
                          <Mail className="w-3.5 h-3.5 text-brand-blue" />
                          <span>Email Address</span>
                        </label>
                        <input
                          id="email-input"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="dennis@example.com"
                          className={`w-full bg-zinc-50 border rounded-xl px-4 py-3 leading-none text-sm text-brand-dark focus:outline-none focus:ring-2 placeholder-zinc-400 transition-colors ${
                            errors.email
                              ? "border-red-500 focus:ring-red-500/20"
                              : "border-zinc-200 focus:ring-brand-blue/30 hover:border-zinc-350"
                          }`}
                        />
                        {errors.email && (
                          <p className="text-red-500 text-[10px] font-mono font-bold">
                            {errors.email}
                          </p>
                        )}
                      </div>

                      {/* Message input */}
                      <div className="space-y-1.5">
                        <label
                          htmlFor="message-input"
                          className="text-xs text-zinc-650 font-mono font-bold flex items-center gap-1.5"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-brand-orange" />
                          <span>Survey Address & Layout Directions</span>
                        </label>
                        <textarea
                          id="message-input"
                          rows={5}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Please supply your physical area info, preferred speed setup date, and housing unit details (e.g. Apartment, Gated Home)."
                          className={`w-full bg-zinc-50 border rounded-xl px-4 py-3 text-sm text-brand-dark focus:outline-none focus:ring-2 placeholder-zinc-400 transition-colors ${
                            errors.message
                              ? "border-red-500 focus:ring-red-500/20"
                              : "border-zinc-200 focus:ring-brand-blue/30 hover:border-zinc-350"
                          }`}
                        />
                        {errors.message && (
                          <p className="text-red-500 text-[10px] font-mono font-bold">
                            {errors.message}
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl text-xs font-black uppercase tracking-widest text-white bg-brand-orange hover:bg-brand-orange/95 shadow-md transition-all disabled:opacity-50 cursor-pointer font-sans"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Routing Blueprint Request...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Send Connection Drop Request</span>
                          </>
                        )}
                      </button>
                    </motion.form>
                  ) : (
                    /* THE SUCCESS STATE CARRIER */
                    <motion.div
                      key="success-screen"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="py-12 text-center space-y-6"
                    >
                      <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center mx-auto shadow-md">
                        <CheckCircle2 className="w-8 h-8 text-emerald-600 animate-pulse" />
                      </div>

                      <div className="space-y-2">
                        <h3 className="text-brand-blue text-2xl font-black font-sans leading-none">
                          Connection Request Queued!
                        </h3>
                        <p className="text-brand-orange text-xs font-mono font-bold uppercase tracking-widest mt-2">
                          admin@instantnet.co.ke Has Received Your Payload
                        </p>
                      </div>

                      <p className="text-zinc-650 text-xs sm:text-sm leading-relaxed max-w-sm mx-auto font-sans font-medium">
                        Thank you for choosing **Instant Net Ltd**! Our regional
                        layout analyst is checking port availability near your
                        drop-box right now. We will call you at your provided
                        telephone number within the next 30 minutes to schedule
                        your physical fiber drop.
                      </p>

                      <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 max-w-sm mx-auto text-left space-y-2.5 font-mono text-xs">
                        <div className="flex justify-between text-zinc-500">
                          <span>Expected Call Callback:</span>
                          <strong className="text-brand-blue">
                            Under 30 minutes
                          </strong>
                        </div>
                        <div className="flex justify-between text-zinc-500">
                          <span>Drop Installation Scope:</span>
                          <strong className="text-brand-orange">
                            Same-Day Setup
                          </strong>
                        </div>
                        <div className="flex justify-between text-zinc-500">
                          <span>Emergency Dispatch:</span>
                          <a
                            href="tel:0757866131"
                            className="text-brand-blue font-bold underline"
                          >
                            0757-866-131
                          </a>
                        </div>
                      </div>

                      <button
                        onClick={() => setIsSuccess(false)}
                        className="px-6 py-2.5 text-xs font-mono font-black uppercase tracking-wider text-zinc-500 hover:text-brand-blue bg-white border border-zinc-200 rounded-lg transition-colors cursor-pointer"
                      >
                        Fill Out Another Form
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* 3. FAQ ACCORDION SUMMARY PART */}
          <div className="max-w-4xl mx-auto mt-24">
            <div className="text-center mb-12">
              <span className="text-[10px] font-mono font-black tracking-widest text-brand-orange bg-white px-3 py-1 rounded-full border border-zinc-200 shadow-sm uppercase">
                Quick Answers
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-blue font-sans mt-3">
                Frequently Asked Questions
              </h2>
              <p className="text-zinc-550 text-xs sm:text-sm mt-2 max-w-lg mx-auto">
                Got questions about getting connected? Read our transparent
                policy breakdown regarding installation, router ownership, and
                service features.
              </p>
            </div>

            <div className="space-y-4">
              {faqItems.map((item, index) => {
                const isOpen = expandedFaqIndex === index;
                return (
                  <div
                    key={index}
                    className="bg-white border border-zinc-200 rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 font-sans focus:outline-none transition-colors group cursor-pointer"
                    >
                      <span className="text-sm font-black text-brand-blue group-hover:text-brand-orange transition-colors">
                        {item.question}
                      </span>
                      <span className="p-1.5 rounded-xl bg-zinc-50 border border-zinc-150 text-brand-blue transition-colors shrink-0">
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-brand-orange" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-zinc-450" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: "easeInOut" }}
                          className="border-t border-zinc-100"
                        >
                          <div className="px-6 py-5 text-zinc-600 text-xs sm:text-sm leading-relaxed bg-zinc-50/50 font-sans font-medium">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
}
