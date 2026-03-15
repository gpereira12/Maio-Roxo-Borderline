"use client";
import { motion } from "framer-motion";

export default function AuthorSection() {
  return (
    <section id="autora" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Título Mobile */}
        <div className="md:hidden mb-12 text-center">
           <span className="text-brand-purple-medium font-bold tracking-widest uppercase text-sm">A Força por Trás da Causa</span>
           <h2 className="text-4xl font-black mt-2">Mary Lopes</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-2 md:order-1"
          >
            <div className="relative">
              <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-brand-purple-light rounded-3xl z-0"></div>
              <div className="bg-brand-purple-light/20 p-4 rounded-3xl relative z-10">
                  <img 
                    src="/assets/mary_lopes.jpeg" 
                    alt="Mary Lopes" 
                    className="rounded-2xl hover:scale-105 transition-all duration-700 w-full aspect-square object-cover shadow-2xl"
                  />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="order-3 md:order-2"
          >
            <div className="hidden md:block">
              <span className="text-brand-purple-medium font-bold tracking-widest uppercase text-sm">A Força por Trás da Causa</span>
              <h2 className="text-4xl md:text-5xl font-black mt-4 mb-8">Mary Lopes</h2>
            </div>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              <p>
                Mary Lopes é a voz e a força que impulsiona este projeto de conscientização. Como mãe, ela transformou a dor da perda de sua filha para o Transtorno de Personalidade Borderline em uma missão de vida: educar, acolher e romper o estigma que cerca a saúde mental.
              </p>
              <p>
                Autora da obra <strong>"Vivendo na Borda"</strong> (produzido em parceria com a Ílios Editorial), Mary dedica seus esforços para que pacientes e familiares não caminhem sozinhos. Ela lidera a organização deste movimento, unindo conhecimento técnico e experiência vivida para oferecer suporte real e esperança.
              </p>
              <p className="font-medium italic text-brand-purple-dark">
                "Minha missão é conscientizar a sociedade sobre este transtorno tão complexo e prover o acolhimento que tantas famílias buscam."
              </p>
            </div>
            
            <div className="mt-10 flex flex-wrap gap-4">
               <a href="https://marylopes.com.br/" target="_blank" rel="noopener noreferrer" className="btn-primary">
                 Conheça o Trabalho
               </a>
               <a href="https://www.instagram.com/marylopes.7/" target="_blank" rel="noopener noreferrer" className="btn-outline">
                 Siga no Instagram
               </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
