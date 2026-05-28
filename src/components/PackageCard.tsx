import React from "react";
import { Link } from "react-router-dom";
import { Check, Flame, ArrowRight, PhoneCall, Wifi } from "lucide-react";
import { motion } from "motion/react";
import { InternetPackage } from "../types";

interface PackageCardProps {
  plan: InternetPackage;
  index: number;
}

export default function PackageCard({ plan, index }: PackageCardProps) {
  const isHighlighted = plan.badge && (plan.badge.includes("Popular") || plan.badge.includes("Ultimate") || plan.badge.includes("Gaming"));

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className={`relative flex flex-col justify-between h-full rounded-2xl transition-all duration-300 ${
        isHighlighted
          ? "bg-white border-2 border-brand-orange shadow-[0_15px_40px_rgba(23,74,139,0.12)] scale-102 lg:scale-105 z-10"
          : "bg-white border border-zinc-200/80 hover:border-brand-blue/30 shadow-sm hover:shadow-xl hover:-translate-y-1.5"
      } p-6 sm:p-7 overflow-hidden text-brand-dark`}
    >
      {/* Background visual highlight */}
      {isHighlighted && (
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-brand-blue to-brand-orange" />
      )}

      {/* Popular/Featured Badge Element */}
      {plan.badge && (
        <div className="absolute top-4 right-4">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-wider ${
              isHighlighted
                ? "bg-brand-orange text-white shadow-sm"
                : "bg-zinc-100 text-brand-blue border border-zinc-200"
            }`}
          >
            {isHighlighted && <Flame className="w-3 h-3 animate-pulse" />}
            {plan.badge}
          </span>
        </div>
      )}

      {/* Speed Header */}
      <div className="mb-5">
        <div className="flex items-baseline gap-1 mt-2">
          <span className="text-5.5xl font-black tracking-tighter text-brand-blue leading-none">
            {plan.speed}
          </span>
          <span className="text-lg font-black text-brand-orange uppercase tracking-wider">
            mbps
          </span>
        </div>
        
        <p className="text-zinc-500 text-[11px] mt-1 capitalize font-mono font-bold flex items-center gap-1.5">
          <Wifi className="w-3.5 h-3.5 text-brand-orange" />
          <span>Symmetrical Fiber Connection</span>
        </p>
      </div>

      {/* Pricing Module */}
      <div className="py-4 border-t border-b border-zinc-100 mb-6 bg-zinc-50/50 -mx-6 px-6 sm:-mx-7 sm:px-7">
        <div className="flex items-baseline justify-between">
          <div>
            <span className="text-[10px] text-zinc-400 block uppercase font-mono tracking-widest font-bold">Billing Price</span>
            <div className="flex items-baseline gap-0.5">
              <span className="text-2xl font-black text-brand-blue">KES {plan.price.toLocaleString()}</span>
              <span className="text-zinc-500 font-bold text-xs">/=</span>
            </div>
          </div>
          <span className="text-[10px] bg-white border border-zinc-200 font-bold px-2.5 py-1 rounded-md text-zinc-650 font-mono">
            {plan.billing.split(" / ")[1]?.toUpperCase() || "UNLIMITED"}
          </span>
        </div>
      </div>

      {/* Detailed Features List */}
      <ul className="space-y-3 mb-8 flex-grow font-sans">
        {plan.features.map((feature, fIdx) => (
          <li key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-600">
            <span className="p-0.5 rounded-full bg-brand-blue/10 border border-brand-blue/20 shrink-0 mt-0.5">
              <Check className="w-3 h-3 text-brand-blue" />
            </span>
            <span className="leading-tight font-medium">{feature}</span>
          </li>
        ))}
      </ul>

      {/* Double Call-To-Action Controls */}
      <div className="space-y-3 pt-4 border-t border-zinc-100">
        <Link
          to={`/contact?plan=${plan.speed}mbps`}
          className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-black uppercase tracking-widest text-white bg-brand-orange hover:bg-brand-orange/95 shadow-md hover:shadow-[#E3702D]/30 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
        >
          <span>Order Package</span>
          <ArrowRight className="w-4 h-4" />
        </Link>

        <a
          href="tel:0757866131"
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-mono font-bold text-zinc-650 hover:text-brand-blue bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 transition-all cursor-pointer"
        >
          <PhoneCall className="w-3.5 h-3.5 text-brand-orange" />
          <span>Call Sales Office</span>
        </a>
      </div>
    </motion.div>
  );
}
