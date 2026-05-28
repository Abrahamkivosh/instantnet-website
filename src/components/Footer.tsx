import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Clock, ShieldCheck, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#0e2d56] text-white border-t border-[#E3702D]/30 pt-16 pb-8 overflow-hidden">
      {/* Subtle modern brand spot light overlays */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#E3702D]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#174A8B]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-zinc-100">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="bg-white/95 p-3 rounded-xl inline-block">
              <Logo showText={true} />
            </div>
            <p className="text-zinc-300 text-sm leading-relaxed max-w-sm mt-3 font-sans">
              Bringing next-generation symmetrical high-speed fiber and high-octane internet connections to Kenyan homes, families, and organizations. Experience unlimited digital avenues with zero limits.
            </p>
            <div className="flex items-center gap-2 pt-2 text-[#f18d53] font-semibold text-xs font-mono uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-[#E3702D]" />
              <span>Licensed ISP Region: Kenya</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-white text-xs font-black tracking-widest uppercase font-sans border-l-2 border-[#E3702D] pl-3">
              Solutions & Routes
            </h3>
            <ul className="space-y-2.5 font-sans">
              <li>
                <Link to="/" onClick={handleScrollToTop} className="text-zinc-300 hover:text-[#E3702D] text-sm transition-colors flex items-center gap-1 group">
                  <ArrowUpRight className="w-3 h-3 text-[#E3702D]/40 group-hover:text-[#E3702D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  Home Page
                </Link>
              </li>
              <li>
                <Link to="/packages" onClick={handleScrollToTop} className="text-zinc-300 hover:text-[#E3702D] text-sm transition-colors flex items-center gap-1 group">
                  <ArrowUpRight className="w-3 h-3 text-[#E3702D]/40 group-hover:text-[#E3702D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  Speeds & Packages
                </Link>
              </li>
              <li>
                <Link to="/about" onClick={handleScrollToTop} className="text-zinc-300 hover:text-[#E3702D] text-sm transition-colors flex items-center gap-1 group">
                  <ArrowUpRight className="w-3 h-3 text-[#E3702D]/40 group-hover:text-[#E3702D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  Our Story & Missions
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={handleScrollToTop} className="text-zinc-300 hover:text-[#E3702D] text-sm transition-colors flex items-center gap-1 group">
                  <ArrowUpRight className="w-3 h-3 text-[#E3702D]/40 group-hover:text-[#E3702D] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  Inquiries & Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Support */}
          <div className="space-y-4 font-sans">
            <h3 className="text-white text-xs font-black tracking-widest uppercase font-sans border-l-2 border-[#E3702D] pl-3">
              Office Hours
            </h3>
            <ul className="space-y-3">
              <li className="flex gap-2.5 text-sm text-zinc-300">
                <Clock className="w-4 h-4 text-[#E3702D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-bold text-xs font-mono uppercase">Sales & Support Helpline</p>
                  <p className="text-xs text-zinc-300">24 Hours / 7 Days a Week</p>
                </div>
              </li>
              <li className="flex gap-2.5 text-sm text-zinc-300">
                <Clock className="w-4 h-4 text-[#E3702D] shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-bold text-xs font-mono uppercase">Nairobi Headquarters</p>
                  <p className="text-xs text-zinc-300">Mon – Sat: 8:00 AM – 6:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="space-y-4">
            <h3 className="text-white text-xs font-black tracking-widest uppercase font-sans border-l-2 border-[#E3702D] pl-3">
              Direct Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:admin@instantnet.co.ke"
                  className="flex gap-2.5 text-sm text-zinc-300 hover:text-[#E3702D] transition-colors group"
                >
                  <Mail className="w-4 h-4 text-[#E3702D] group-hover:scale-110 transition-transform shrink-0" />
                  <span className="break-all font-mono text-xs">admin@instantnet.co.ke</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:0757866131"
                  className="flex gap-2.5 text-sm text-zinc-300 hover:text-[#E3702D] transition-colors group"
                >
                  <Phone className="w-4 h-4 text-[#E3702D] group-hover:scale-110 transition-transform shrink-0" />
                  <span className="font-mono text-xs">0757-866-131</span>
                </a>
              </li>
              <li className="flex gap-2.5 text-sm text-zinc-300">
                <MapPin className="w-4 h-4 text-[#E3702D] shrink-0" />
                <span className="text-xs">
                  Avenue House, Mama Ngina St, Nairobi CBD
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Separator */}
        <div className="border-t border-white/10 pt-8 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-400 text-xs text-center sm:text-left font-sans">
            &copy; {currentYear} <span className="text-white font-semibold">Instant Net Ltd</span>. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-4 text-zinc-400 text-xs justify-center font-sans">
            <Link to="/about" onClick={handleScrollToTop} className="hover:text-[#E3702D] transition-colors">Privacy Policy</Link>
            <span>&bull;</span>
            <Link to="/packages" onClick={handleScrollToTop} className="hover:text-[#E3702D] transition-colors">SLA Agreement</Link>
            <span>&bull;</span>
            <Link to="/contact" onClick={handleScrollToTop} className="hover:text-[#E3702D] transition-colors">Support FAQ</Link>
            <span>&bull;</span>
            <button onClick={handleScrollToTop} className="hover:text-[#E3702D] text-white font-black uppercase font-mono tracking-widest text-[10px] transition-colors cursor-pointer">
              Back to Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
