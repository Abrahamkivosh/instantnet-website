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
  ChevronUp
} from "lucide-react";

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
      question: "How long does physical fiber installation and network activation take?",
      answer: "Our specialized crew typically activates connections within 24 hours (and often same-day) following a successful physical survey check in our covered zones. Our fiber technician lays the hardware drop, installs the indoor termination box, checks signal levels, and sets up your ONT wireless gateway in a single swift visit."
    },
    {
      question: "Who owns the ONT optical fiber router equipment?",
      answer: "Instant Net Ltd provides and retains ownership of the high-speed fiber ONT router during your active subscription service. We provide full setup, over-the-air security patches, and instant hardware replacements at zero rental or maintenance cost."
    },
    {
      question: "Are your fiber subscription levels truly symmetrical and unlimited?",
      answer: "Absolutely. All Instant Net packages feature symmetrical bandwidth allocations, translating to identical high velocities for downloading and uploading. We enforce zero hidden Fair Use Policies (FUP), data caps, or monthly throttle targets."
    },
    {
      question: "What physical areas are currently connected by Instant Net?",
      answer: "We are actively expanding across Nairobi CBD, major high-density apartment blocks, corporate office complexes, and selected residential estates. Submit a physical address through our check form, and our layout surveyor will run a feasibility check free of charge."
    },
    {
      question: "How do subscriptions renew and what are the payment options?",
      answer: "We offer seamless payments through M-Pesa channels, secure direct electronic bank transfers, or credit card portals. Upon billing clearance, our system instantly triggers automated service renewed confirmation and generates official digital receipts."
    }
  ];

  // Pre-fill message on component load if plan query parameter exists
  useEffect(() => {
    if (requestedPlan) {
      setMessage(`Hi Instant Net Ltd, I am extremely interested in getting connected to your fast, unlimited ${requestedPlan} symmetrical fiber plan. Please reach out to me for a physical site survey and fiber installation drop.`);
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
      const response = await fetch("https://formsubmit.co/ajax/admin@instantnet.co.ke", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          message,
          _subject: requestedPlan ? `New Connection Setup: ${requestedPlan}` : "New Website Inquiry"
        })
      });

      if (response.ok) {
        setIsSuccess(true);
        // Clear inputs on success
        setName("");
        setEmail("");
        setPhone("");
        setMessage("");
      } else {
        throw new Error("Form submission rejected by server gateway. Please try calling us directly.");
      }
    } catch (err: any) {
      console.error(err);
      setServerError(err?.message || "Something went wrong while submitting the form. Please call 0757-866-131 directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative pt-24 pb-20 overflow-hidden min-h-screen bg-[#F2F2F2] text-[#1E293B] grid-pattern">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#174A8B]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#E3702D]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 1. SECTION TITLES */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-black tracking-widest text-[#E3702D] bg-white px-3.5 py-1.5 rounded-full border border-zinc-200 shadow-sm uppercase">Get in Touch</span>
          <h1 className="text-4xl font-extrabold text-[#174A8B] mt-4 leading-none font-sans">
            Connect Instantly with Our <br />
            <span className="bg-gradient-to-r from-[#174A8B] to-[#E3702D] bg-clip-text text-transparent">
              Support & Sales Office
            </span>
          </h1>
          <p className="text-zinc-650 text-xs sm:text-sm mt-3 leading-relaxed">
            Fill out our formal drop-survey request form below, email us, or call our hotlines directly. Our localized team responds in minutes.
          </p>
        </div>

        {/* 2. CORE INFORMATION + FORM WRAPPER ROW */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-8 max-w-6xl mx-auto">
          
          {/* Left: Contact Info Block */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-6 rounded-2xl bg-white border border-zinc-200 shadow-xl space-y-6">
              <h3 className="text-[#174A8B] text-base font-black font-sans border-b border-zinc-150 pb-3 flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#E3702D]" />
                Directory Listings
              </h3>

              <div className="space-y-4 font-sans">
                
                {/* Phone Card */}
                <div className="flex gap-4 p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                  <div className="p-3 bg-[#E3702D]/10 text-[#E3702D] rounded-xl flex items-center justify-center shrink-0 w-11 h-11 border border-[#E3702D]/10">
                    <Phone className="w-5 h-5 animate-bounce" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block font-bold">Direct Call Line</span>
                    <a href="tel:0757866131" className="text-[#174A8B] font-black hover:text-[#E3702D] transition-colors font-mono">
                      0757-866-131
                    </a>
                    <span className="text-[10px] text-zinc-400 block mt-0.5 font-bold">24-hour engineering standby line</span>
                  </div>
                </div>

                {/* Mail Card */}
                <div className="flex gap-4 p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                  <div className="p-3 bg-[#174A8B]/10 text-[#174A8B] rounded-xl flex items-center justify-center shrink-0 w-11 h-11 border border-[#174A8B]/10">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block font-bold">Sales & Admin Inbox</span>
                    <a href="mailto:admin@instantnet.co.ke" className="text-[#174A8B] font-black hover:text-[#E3702D] transition-colors font-mono">
                      admin@instantnet.co.ke
                    </a>
                    <span className="text-[10px] text-zinc-400 block mt-0.5 font-bold">Average Response: Under 1 hour</span>
                  </div>
                </div>

                {/* Location Card */}
                <div className="flex gap-4 p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                  <div className="p-3 bg-[#174A8B]/10 text-[#174A8B] rounded-xl flex items-center justify-center shrink-0 w-11 h-11 border border-[#174A8B]/10">
                    <MapPin className="w-5 h-5 text-[#174A8B]" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block font-bold">Physical Headquarters</span>
                    <p className="text-[#1E293B] font-black text-sm">
                      Avenue House, Mama Ngina St.
                    </p>
                    <span className="text-[10px] text-zinc-400 block mt-0.5 font-semi">Nairobi CBD, Kenya</span>
                  </div>
                </div>

                {/* Clock Card */}
                <div className="flex gap-4 p-3 rounded-xl hover:bg-zinc-50 transition-colors">
                  <div className="p-3 bg-[#E3702D]/10 text-[#E3702D] rounded-xl flex items-center justify-center shrink-0 w-11 h-11 border border-[#E3702D]/10">
                    <Clock className="w-5 h-5 text-[#E3702D]" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-400 block font-bold">Operational Timeline</span>
                    <p className="text-[#1E293B] font-black text-xs font-mono uppercase">
                      24 Hours / 7 Days / 365 Days
                    </p>
                    <span className="text-[10px] text-zinc-400 block mt-0.5 font-semi">On-call dispatch team active</span>
                  </div>
                </div>

              </div>
            </div>

            {/* SLA check stamp */}
            <div className="p-5 rounded-2xl bg-white border border-zinc-200 shadow-md flex gap-4 items-center">
              <ShieldCheck className="w-8 h-8 text-[#E3702D] shrink-0" />
              <div className="font-sans">
                <h4 className="text-[#174A8B] font-black text-xs font-mono uppercase tracking-wider">Free Network Feasibility Check</h4>
                <p className="text-zinc-500 text-[11px] font-medium leading-relaxed">
                  Our surveyors test port capabilities in your building free of charge. Absolutely zero invoice generated until speed checks pass.
                </p>
              </div>
            </div>

          </div>

          {/* Right: Contact Form Block */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-zinc-200 shadow-xl relative text-[#1E293B]">
              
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
                      <div className="p-3 rounded-xl bg-[#E3702D]/5 border border-[#E3702D]/20 flex items-center justify-between text-xs text-[#E3702D] font-sans font-black">
                        <span>Selected Broadband Speeds: <strong className="uppercase font-mono tracking-widest text-[#E3702D]">{requestedPlan} Plan</strong></span>
                        <span className="h-2.5 w-2.5 rounded-full bg-[#E3702D] animate-ping" />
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
                        <label htmlFor="name-input" className="text-xs text-zinc-650 font-mono font-bold flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-[#174A8B]" />
                          <span>Full Name</span>
                        </label>
                        <input
                          id="name-input"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your Name (e.g. Dennis Omanga)"
                          className={`w-full bg-zinc-50 border rounded-xl px-4 py-3 leading-none text-sm text-[#1E293B] focus:outline-none focus:ring-2 placeholder-zinc-400 transition-colors ${
                            errors.name ? "border-red-500 focus:ring-red-500/20" : "border-zinc-200 focus:ring-[#174A8B]/30 hover:border-zinc-350"
                          }`}
                        />
                        {errors.name && <p className="text-red-500 text-[10px] font-mono font-bold">{errors.name}</p>}
                      </div>

                      {/* Phone input */}
                      <div className="space-y-1.5">
                        <label htmlFor="phone-input" className="text-xs text-zinc-650 font-mono font-bold flex items-center gap-1.5">
                          <Phone className="w-3.5 h-3.5 text-[#E3702D]" />
                          <span>M-Pesa / Phone Number</span>
                        </label>
                        <input
                          id="phone-input"
                          type="text"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="0757-866-131"
                          className={`w-full bg-zinc-50 border rounded-xl px-4 py-3 leading-none text-sm text-[#1E293B] focus:outline-none focus:ring-2 placeholder-zinc-400 transition-colors ${
                            errors.phone ? "border-red-500 focus:ring-red-500/20" : "border-zinc-200 focus:ring-[#E3702D]/30 hover:border-zinc-350"
                          }`}
                        />
                        {errors.phone && <p className="text-red-500 text-[10px] font-mono font-bold">{errors.phone}</p>}
                      </div>
                    </div>

                    {/* Email input */}
                    <div className="space-y-1.5">
                      <label htmlFor="email-input" className="text-xs text-zinc-650 font-mono font-bold flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#174A8B]" />
                        <span>Email Address</span>
                      </label>
                      <input
                        id="email-input"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="dennis@example.com"
                        className={`w-full bg-zinc-50 border rounded-xl px-4 py-3 leading-none text-sm text-[#1E293B] focus:outline-none focus:ring-2 placeholder-zinc-400 transition-colors ${
                          errors.email ? "border-red-500 focus:ring-red-500/20" : "border-zinc-200 focus:ring-[#174A8B]/30 hover:border-zinc-350"
                        }`}
                      />
                      {errors.email && <p className="text-red-500 text-[10px] font-mono font-bold">{errors.email}</p>}
                    </div>

                    {/* Message input */}
                    <div className="space-y-1.5">
                      <label htmlFor="message-input" className="text-xs text-zinc-650 font-mono font-bold flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-[#E3702D]" />
                        <span>Survey Address & Layout Directions</span>
                      </label>
                      <textarea
                        id="message-input"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Please supply your physical area info, preferred speed setup date, and housing unit details (e.g. Apartment, Gated Home)."
                        className={`w-full bg-zinc-50 border rounded-xl px-4 py-3 text-sm text-[#1E293B] focus:outline-none focus:ring-2 placeholder-zinc-400 transition-colors ${
                          errors.message ? "border-red-500 focus:ring-red-500/20" : "border-zinc-200 focus:ring-[#174A8B]/30 hover:border-zinc-350"
                        }`}
                      />
                      {errors.message && <p className="text-red-500 text-[10px] font-mono font-bold">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl text-xs font-black uppercase tracking-widest text-white bg-[#E3702D] hover:bg-[#E3702D]/95 shadow-md transition-all disabled:opacity-50 cursor-pointer font-sans"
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
                      <h3 className="text-[#174A8B] text-2xl font-black font-sans leading-none">Connection Request Queued!</h3>
                      <p className="text-[#E3702D] text-xs font-mono font-bold uppercase tracking-widest mt-2">
                        admin@instantnet.co.ke Has Received Your Payload
                      </p>
                    </div>

                    <p className="text-zinc-650 text-xs sm:text-sm leading-relaxed max-w-sm mx-auto font-sans font-medium">
                      Thank you for choosing **Instant Net Ltd**! Our regional layout analyst is checking port availability near your drop-box right now. We will call you at your provided telephone number within the next 30 minutes to schedule your physical fiber drop.
                    </p>

                    <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 max-w-sm mx-auto text-left space-y-2.5 font-mono text-xs">
                      <div className="flex justify-between text-zinc-500">
                        <span>Expected Call Callback:</span>
                        <strong className="text-[#174A8B]">Under 30 minutes</strong>
                      </div>
                      <div className="flex justify-between text-zinc-500">
                        <span>Drop Installation Scope:</span>
                        <strong className="text-[#E3702D]">Same-Day Setup</strong>
                      </div>
                      <div className="flex justify-between text-zinc-500">
                        <span>Emergency Dispatch:</span>
                        <a href="tel:0757866131" className="text-[#174A8B] font-bold underline">0757-866-131</a>
                      </div>
                    </div>

                    <button
                      onClick={() => setIsSuccess(false)}
                      className="px-6 py-2.5 text-xs font-mono font-black uppercase tracking-wider text-zinc-500 hover:text-[#174A8B] bg-white border border-zinc-200 rounded-lg transition-colors cursor-pointer"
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
            <span className="text-[10px] font-mono font-black tracking-widest text-[#E3702D] bg-white px-3 py-1 rounded-full border border-zinc-200 shadow-sm uppercase">Quick Answers</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#174A8B] font-sans mt-3">
              Frequently Asked Questions
            </h2>
            <p className="text-zinc-550 text-xs sm:text-sm mt-2 max-w-lg mx-auto">
              Got questions about getting connected? Read our transparent policy breakdown regarding installation, router ownership, and service features.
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
                    <span className="text-sm font-black text-[#174A8B] group-hover:text-[#E3702D] transition-colors">
                      {item.question}
                    </span>
                    <span className="p-1.5 rounded-xl bg-zinc-50 border border-zinc-150 text-[#174A8B] transition-colors shrink-0">
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#E3702D]" />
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
  );
}
