"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Banner */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img 
          src="/assets/banner_enhanced.png" 
          alt="Maio Roxo Banner" 
          className="w-full h-full object-cover md:object-right object-[80%_center] opacity-100"
        />
        {/* Overlay - Fundo esmaecido (mais forte no mobile, leve no desktop) */}
        <div className="absolute inset-0 bg-black/60 md:bg-black/20 z-10 transition-colors duration-500"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-slate-50/10 z-20"></div>
      </div>

      <div className="container mx-auto px-6 relative z-30 flex flex-col items-center text-center">
        {/* Conteúdo visível apenas no Mobile */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="md:hidden mt-20"
        >
          <h1 className="text-5xl font-black text-white mb-4 drop-shadow-2xl">Maio Roxo</h1>
          <p className="text-xl text-white/90 font-medium max-w-xs mx-auto drop-shadow-lg">
            Conscientização sobre o Transtorno de Personalidade Borderline
          </p>
        </motion.div>
      </div>

      {/* Floating element for aesthetics - Now a Button */}
      <motion.a 
        href="#maio-roxo"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, -10, 0] }}
        whileHover={{ scale: 1.1, backgroundColor: "rgba(255, 255, 255, 0.2)" }}
        transition={{ 
          y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
          scale: { duration: 0.2 },
          backgroundColor: { duration: 0.2 }
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-brand-purple-deep p-4 rounded-3xl transition-colors z-40 cursor-pointer"
      >
        <span className="text-[10px] font-black tracking-[0.2em] uppercase bg-white/40 px-2 py-0.5 rounded backdrop-blur-sm">Conheça</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
      </motion.a>
    </section>
  );
}
