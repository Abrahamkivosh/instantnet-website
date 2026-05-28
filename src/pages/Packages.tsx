import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  HelpCircle,
  Cpu,
  Tv,
  Users,
  Gamepad,
  Sparkles,
  PhoneCall,
  Wrench,
  CheckCircle2
} from "lucide-react";
import { packagesData } from "../data";
import PackageCard from "../components/PackageCard";
import { Helmet } from "react-helmet-async";


type PlanTypeFilter = "all" | "home" | "family" | "gaming" | "business";

export default function Packages() {
  const [filter, setFilter] = useState<PlanTypeFilter>("all");

  // Interactive Speed Calculator hooks
  const [deviceCount, setDeviceCount] = useState<number>(3);
  const [primaryActivity, setPrimaryActivity] = useState<string>("streaming");
  const [recommendedPlan, setRecommendedPlan] = useState<number | null>(null);

  // Dynamic Calculation Algorithm
  const handleCalculateSpeed = () => {
    let baseSpeed = 0;
    
    // Evaluate based on activity
    if (primaryActivity === "social") {
      baseSpeed = deviceCount * 2; // ~2mbps per device
    } else if (primaryActivity === "work") {
      baseSpeed = deviceCount * 4; // ~4mbps per device
    } else if (primaryActivity === "streaming") {
      baseSpeed = deviceCount * 6; // ~6mbps per device
    } else if (primaryActivity === "gaming") {
      baseSpeed = deviceCount * 8 + 5; // ~8mbps per device + latency margin
    }

    // Snap recommended plan speed to the nearest higher speed inside packages
    const availableSpeeds = [5, 10, 15, 20, 30, 40, 50];
    const snap = availableSpeeds.find(speed => speed >= baseSpeed) || 50;
    
    setRecommendedPlan(snap);
  };

  // Filter packagesData based on selected filter
  const filteredPlans = packagesData.filter((plan) => {
    if (filter === "all") return true;
    return plan.type === filter;
  });

  return (
      <React.Fragment>
              <Helmet></Helmet>
    <div className="relative pt-24 pb-20 overflow-hidden min-h-screen bg-brand-light text-brand-dark grid-pattern">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 1. HEADER SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-white border border-zinc-200 rounded-full text-[10px] font-mono font-black tracking-widest text-brand-orange uppercase mb-4 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-orange animate-pulse" />
            <span>Truly Symmetrical Fiber Connections / Unlimited Usage</span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-black tracking-tight text-brand-blue leading-none font-sans"
          >
            High-Performance <br />
            <span className="bg-linear-to-r from-brand-blue to-brand-orange bg-clip-text text-transparent">
              Internet Packages
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-600 text-xs sm:text-sm mt-4 max-w-xl mx-auto font-sans font-medium"
          >
            Select the speed profile that matches your household or corporate bandwidth needs. High-speed, low-ping connections starting from as low as KES 1,000/= per month.
          </motion.p>
        </div>

        {/* 2. PLAN FILTER TAB BAR */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {([
            { id: "all", label: "All Speed Plans" },
            { id: "home", label: "Smart Home" },
            { id: "family", label: "Family / Streaming" },
            { id: "gaming", label: "Active Gaming" },
            { id: "business", label: "Office / Business" }
          ] as const).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-black tracking-widest uppercase transition-all font-sans cursor-pointer ${
                filter === tab.id
                  ? "bg-brand-orange text-white shadow-md hover:bg-brand-orange/90"
                  : "bg-white text-zinc-650 hover:text-brand-blue border border-zinc-200/80 shadow-sm"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 3. PLANS GRID DISPLAY WITH TRANSITIONS */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          <AnimatePresence mode="popLayout">
            {filteredPlans.map((plan, index) => (
              <motion.div
                layout
                key={plan.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
              >
                <PackageCard plan={plan} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* 4. SPEED RECOMMENDER SMART APPLET */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 rounded-3xl bg-white border border-zinc-200 shadow-xl max-w-4xl mx-auto relative mb-20 overflow-hidden"
        >
          {/* Ambient overlay */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-brand-blue/5 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left selector fields */}
            <div className="lg:col-span-12 xl:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-brand-blue/10 border border-brand-blue/20 text-brand-blue rounded-xl shrink-0">
                  <HelpCircle className="w-5 h-5 text-brand-blue" />
                </div>
                <div>
                  <h3 className="text-brand-blue text-lg font-black font-sans leading-none">Confused on what plan corresponds?</h3>
                  <p className="text-zinc-500 text-[10px] uppercase font-mono tracking-wider font-bold mt-1">Automatic Bandwidth Assessor</p>
                </div>
              </div>

              {/* Slider Devices */}
              <div className="space-y-3">
                <div className="flex justify-between text-xs text-zinc-650 font-mono font-bold">
                  <span>Estimated concurrency (Connected Users/Devices):</span>
                  <span className="text-brand-orange font-sans text-sm font-black">{deviceCount} {deviceCount === 1 ? 'Device' : 'Devices'}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="15"
                  value={deviceCount}
                  onChange={(e) => setDeviceCount(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-ew-resize accent-[#E3702D]"
                />
                <div className="flex justify-between text-[9px] text-zinc-400 font-mono font-bold">
                  <span>Single Setup</span>
                  <span>5 Terminals</span>
                  <span>10 Stations</span>
                  <span>15+ Accounts</span>
                </div>
              </div>

              {/* Grid Selector Activity */}
              <div className="space-y-3">
                <label className="text-xs text-zinc-650 font-mono font-bold block">Primary Connection Task Profile:</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { id: "social", label: "Email, Social & Browsing", icon: Users },
                    { id: "work", label: "Remote Zoom & Cloud Tasks", icon: Cpu },
                    { id: "streaming", label: "4K Video Streams & Movies", icon: Tv },
                    { id: "gaming", label: "Competitive Multi-Gaming", icon: Gamepad }
                  ].map((act) => {
                    const IconComp = act.icon;
                    return (
                      <button
                        key={act.id}
                        onClick={() => setPrimaryActivity(act.id)}
                        className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center gap-3 ${
                          primaryActivity === act.id
                            ? "bg-brand-blue/5 border-brand-blue text-brand-blue"
                            : "bg-zinc-50 border-zinc-200 text-zinc-600 hover:text-brand-blue hover:bg-zinc-100"
                        }`}
                      >
                        <div className={`p-1.5 rounded-lg ${primaryActivity === act.id ? 'bg-brand-blue text-white' : 'bg-zinc-200 text-zinc-500'}`}>
                          <IconComp className="w-3.5 h-3.5 shrink-0" />
                        </div>
                        <span className="text-xs font-black leading-none">{act.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={handleCalculateSpeed}
                className="w-full py-3.5 text-xs uppercase tracking-widest font-black text-white bg-brand-orange hover:bg-brand-orange/90 rounded-xl transition-all shadow-md cursor-pointer font-sans"
              >
                Perform Calculations
              </button>
            </div>

            {/* Right calculated display module */}
            <div className="lg:col-span-12 xl:col-span-5 flex flex-col items-center justify-center p-6 border border-zinc-200 rounded-2xl bg-zinc-50 min-h-[220px]">
              {recommendedPlan ? (
                <div className="text-center space-y-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-mono font-black uppercase tracking-widest bg-emerald-50 text-emerald-700 border border-emerald-200 animate-pulse">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Ideal Assessment Verified
                  </span>
                  <div>
                    <span className="text-6.5xl font-black text-brand-blue tracking-tighter font-sans leading-none block">
                      {recommendedPlan}
                    </span>
                    <span className="text-xs font-black text-brand-orange uppercase font-mono tracking-widest block mt-1.5">
                      MBPS SYMMETRICAL
                    </span>
                  </div>
                  
                  {/* Package estimate details matching packagesData */}
                  <div className="space-y-1">
                    <p className="text-zinc-700 text-xs font-black uppercase font-mono tracking-wider">
                      KES {packagesData.find(p => p.speed === recommendedPlan)?.price.toLocaleString()}/= MONTHLY
                    </p>
                    <p className="text-zinc-400 text-[10px] leading-relaxed max-w-xs mx-auto">
                      Includes gigabit router, optical drop cable, and dedicated region standby back-up.
                    </p>
                  </div>

                  <a
                    href={`/contact?plan=${recommendedPlan}mbps`}
                    className="w-full inline-flex items-center justify-center py-2.5 px-5 text-sm font-black uppercase tracking-widest bg-brand-orange text-white hover:bg-brand-orange/95 rounded-xl shadow-md transition-all cursor-pointer font-sans"
                  >
                    Lock in {recommendedPlan} Mbps
                  </a>
                </div>
              ) : (
                <div className="text-center space-y-3 p-4">
                  <Wrench className="w-10 h-10 text-zinc-350 mx-auto animate-bounce" />
                  <p className="text-zinc-500 text-xs font-mono font-bold uppercase tracking-wide">
                    Telemetry Inactive
                  </p>
                  <p className="text-zinc-500 text-xs leading-relaxed max-w-xs mx-auto font-sans">
                    Adjust connected terminal indicators above, specify dominant use profile, and tap "Perform Calculations" to receive network blueprints.
                  </p>
                </div>
              )}
            </div>

          </div>
        </motion.div>

        {/* 5. GENERAL SERVICE AGREEMENT / CALL ACTION */}
        <div className="rounded-3xl bg-linear-to-br from-brand-blue to-brand-blue-dark text-white overflow-hidden shadow-xl max-w-4xl mx-auto p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 border-b-4 border-brand-orange">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-white text-lg font-black font-sans leading-none">Need Corporate Dedicated Fiber?</h4>
            <p className="text-zinc-300 text-xs leading-relaxed max-w-md mt-2">
              Symmetrical dedicated pipelines, redundant tunnels, dual IP ranges, and custom business level SLA agreements are catered for under 24 hour standby backup.
            </p>
          </div>
          <a
            href="tel:0757866131"
            className="inline-flex items-center gap-2 px-6 py-3.5 text-xs font-black uppercase tracking-widest text-brand-orange bg-white rounded-xl hover:bg-zinc-50 transition-all cursor-pointer shadow-md"
          >
            <PhoneCall className="w-4 h-4 text-brand-orange animate-bounce" />
            <span>0757-866-131</span>
          </a>
        </div>

      </div>
    </div>
      </React.Fragment>
  );
}
