//src/pages/About.tsx
import React from "react";
import { motion } from "motion/react";
import {
  ShieldCheck,
  Target,
  Users,
  Award,
  Clock,
  HeartHandshake,
  Network,
  Zap
} from "lucide-react";
import { companyHighlights } from "../data";

export default function About() {
  const values = [
    {
      title: "Symmetrical Speeds",
      description: "We deliver true unthrottled unlimited internet. Symmetrical upload and download routes mean absolute reliability for remote operations, cloud tasks, and smart-unit feeds.",
      icon: Zap,
      color: "text-[#174A8B]",
      bgColor: "bg-[#174A8B]/10"
    },
    {
      title: "Pure Transparency",
      description: "No hidden charges, fair-use volume caps, or sudden rate hikes. We provide honest, fast, and highly reliable connection parameters that match your package choice.",
      icon: ShieldCheck,
      color: "text-[#E3702D]",
      bgColor: "bg-[#E3702D]/10"
    },
    {
      title: "Local Technical Experts",
      description: "We avoid robotic automatic hotlines. Our localized standby team is based within your region to respond, survey, and install physical support lines in real-time.",
      icon: Users,
      color: "text-[#174A8B]",
      bgColor: "bg-[#174A8B]/10"
    },
    {
      title: "Kenyan Sourced & Grown",
      description: "Tailored monthly subscription plans starting from KES 1,000/= ensure every local household can comfortably support studies, zoom classes, and digital careers.",
      icon: HeartHandshake,
      color: "text-[#E3702D]",
      bgColor: "bg-[#E3702D]/10"
    }
  ];

  const milestones = [
    {
      year: "2023",
      title: "The Genesis",
      description: "Founded in Nairobi with a simple pilot project of 50 subscribers, aimed at breaking the monopoly of over-throttled, highly expensive local ISP lines."
    },
    {
      year: "2024",
      title: "Optic Backbone Upgrades",
      description: "Transitioned 100% of our backbone infrastructure into dual-redundant ring network fiber, dramatically elevating service stability to 99.9% uptime."
    },
    {
      year: "2025",
      title: "50+ Estates Connected",
      description: "Expanded drop ports to Thika, Eldoret, and major Nairobi suburbs, registering over 10,000 concurrent household clients on our billing engine."
    },
    {
      year: "2026",
      title: "Next-Gen Symmetrical Speeds",
      description: "Introduced advanced gamer plans and optimized corporate backup drops, pushing active subscriber counts beyond 15,000 happy nodes."
    }
  ];

  return (
    <div className="relative pt-24 pb-20 min-h-screen bg-[#F2F2F2] text-[#1E293B] overflow-hidden grid-pattern">
      {/* Decorative brand overlays */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#174A8B]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#E3702D]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 1. HERO STORY BRIEF */}
        <section className="py-12 border-b border-zinc-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <span className="text-xs font-mono font-black tracking-widest text-[#E3702D] bg-white px-3.5 py-1.5 rounded-full border border-zinc-200 shadow-sm uppercase">
                Our Story & Vision
              </span>
              <h1 className="text-4xl sm:text-5xl font-black text-[#174A8B] leading-tight font-sans">
                Fast & Stable <br />
                Broadband for Every <br />
                <span className="bg-gradient-to-r from-[#174A8B] to-[#E3702D] bg-clip-text text-transparent">
                  Kenyan Territory
                </span>
              </h1>
              <p className="text-zinc-650 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto lg:mx-0">
                At **Instant Net Ltd**, we launched our pilot with a transparent, uncompromising goal: to solve the sluggish speed bottlenecks, arbitrary volume limits, and steep costs that previously held back digital workers, students, gamers, and local SMEs across Kenya. 
              </p>
              <p className="text-zinc-650 text-xs sm:text-sm leading-relaxed max-w-xl mx-auto lg:mx-0">
                We design our own physical layout grids, prioritizing symmetrical bandwidth pathways, redundant transmission gear, and clean, clutter-free physical drop layouts. We don't just sell megabits—we wire up a reliable digital future.
              </p>
            </div>

            <div className="lg:col-span-6 relative">
              <div className="p-8 rounded-3xl bg-white border border-zinc-200 shadow-xl relative overflow-hidden text-[#1E293B]">
                {/* Visual decoration */}
                <Network className="w-16 h-16 text-[#174A8B]/10 absolute -right-2 -bottom-2" />
                
                <h3 className="text-[#E3702D] text-xs font-black font-mono uppercase tracking-widest bg-zinc-50 border border-zinc-150 py-1 px-3.5 rounded-full inline-block">Our Core Policy</h3>
                <p className="text-zinc-700 text-xs sm:text-sm leading-relaxed mt-5 italic font-sans font-medium">
                  "To democratize unthrottled, ultra-reliable network pipelines across Kenyan suburbs, giving families, student units, and businesses the robust connections they deserve on a simple, dependable ISP platform."
                </p>

                <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-zinc-150">
                  <div>
                    <span className="text-3xl font-black text-[#174A8B] block leading-none">15,000+</span>
                    <span className="text-zinc-500 text-[10px] uppercase tracking-widest font-mono font-bold block mt-1">Concurrents</span>
                  </div>
                  <div>
                    <span className="text-3xl font-black text-[#E3702D] block leading-none">99.9%</span>
                    <span className="text-zinc-500 text-[10px] uppercase tracking-widest font-mono font-bold block mt-1">Uptime SLA</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* 2. VALUES GRID - WHITE CARDS ON LIGHT GRAY */}
        <section className="py-20">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-black tracking-widest text-[#E3702D] uppercase bg-white px-3 py-1.5 rounded-full border border-zinc-200 shadow-sm">
              Values & Ethics
            </span>
            <h2 className="text-3xl font-black text-[#174A8B] mt-4 leading-tight font-sans">
              Our Non-Negotiable Operating Pillars
            </h2>
            <p className="text-zinc-500 text-xs sm:text-xs mt-3 max-w-md mx-auto font-sans leading-relaxed">
              How we lay down our fiber runs, secure hardware drops, and optimize our routing ports for a healthy network.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((val, idx) => {
              const IconComponent = val.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-zinc-200/65 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex gap-5 text-[#1E293B]"
                >
                  <div className={`p-3 shrink-0 rounded-xl ${val.bgColor} w-12 h-12 flex items-center justify-center border border-zinc-100`}>
                    <IconComponent className={`w-5 h-5 ${val.color}`} />
                  </div>
                  <div className="space-y-1.5 font-sans">
                    <h3 className="text-[#174A8B] text-base font-black tracking-tight">{val.title}</h3>
                    <p className="text-zinc-500 text-xs sm:text-xs leading-relaxed font-medium">{val.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. DYNAMIC MILESTONE STORY SECTION - WHITE CARD BOX WITH TIMELINE */}
        <section className="py-20 border border-zinc-200 bg-white shadow-xl rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#174A8B]/2 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
            <span className="text-xs font-mono font-black tracking-widest text-[#E3702D] uppercase bg-zinc-50 px-3 py-1.5 rounded-full border border-zinc-200 shadow-sm">
              Growth Chronology
            </span>
            <h2 className="text-3xl font-black text-[#174A8B] mt-4 font-sans leading-tight">Expanded Grid Coverage</h2>
            <p className="text-zinc-500 text-xs sm:text-xs mt-3 font-sans leading-relaxed max-w-md mx-auto">
              From a single neighborhood fiber stack to an robust, dual-network ring feeding households in multiple major sub-regions.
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
                <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 flex h-4.5 w-4.5 rounded-full bg-white border-2 border-[#174A8B] justify-center items-center">
                  <div className="h-2 w-2 rounded-full bg-[#E3702D]" />
                </div>

                <div className="space-y-2 font-sans">
                  <span className="inline-block px-3 py-0.5 bg-[#E3702D]/10 text-[#E3702D] rounded-full text-[10px] font-mono font-black uppercase tracking-wider leading-none">
                    {mil.year}
                  </span>
                  <h4 className="text-lg font-black text-[#174A8B] pt-1 leading-none">{mil.title}</h4>
                  <p className="text-zinc-500 text-xs sm:text-xs leading-relaxed max-w-2xl font-medium">{mil.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
