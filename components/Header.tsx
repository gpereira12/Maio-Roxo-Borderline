"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 flex justify-center p-4 transition-all duration-300 ${isScrolled ? "translate-y-0" : "translate-y-2"}`}>
      <nav className={`glass w-full max-w-6xl px-4 md:px-6 py-2.5 rounded-full flex justify-between items-center shadow-xl transition-all duration-300 ${isScrolled ? "bg-white/95" : "bg-white/80"}`}>
        {/* Logo */}
        <a href="#" className="text-brand-purple-deep font-black text-sm md:text-lg tracking-tighter hover:scale-105 transition-transform shrink-0">
          Mundo Borderline
        </a>

        {/* Desktop Links - Hidden on Mobile */}
        <div className="hidden lg:flex items-center gap-6">
          <a href="#maio-roxo" className="text-[10px] font-bold uppercase tracking-widest text-slate-600 hover:text-brand-purple-medium transition-colors">Maio Roxo</a>
          <a href="#tpb" className="text-[10px] font-bold uppercase tracking-widest text-slate-600 hover:text-brand-purple-medium transition-colors">Transtorno Borderline</a>
          <a href="#video-projeto" className="text-[10px] font-bold uppercase tracking-widest text-slate-600 hover:text-brand-purple-medium transition-colors">O Projeto</a>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 md:gap-4">
          <a href="tel:188" className="bg-red-50 text-red-600 px-3 md:px-4 py-1.5 rounded-full text-[10px] md:text-xs font-bold border border-red-100 flex items-center gap-2 hover:bg-red-100 transition-all">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="hidden xs:inline">Ligue 188</span>
            <span className="xs:hidden font-black">188</span>
          </a>

          <a href="#livros" className="bg-brand-purple-dark text-white px-4 md:px-6 py-2 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest hover:bg-brand-purple-deep transition-all shadow-lg shadow-purple-900/10 active:scale-95 whitespace-nowrap">
            Livros
          </a>
        </div>
      </nav>
    </header>
  );
}
