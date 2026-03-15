"use client";
import { motion } from "framer-motion";

export default function VideoSection() {
  return (
    <section id="video-projeto" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <span className="text-brand-purple-medium font-bold tracking-widest uppercase text-sm">Legislação e Conscientização</span>
            <h2 className="text-4xl md:text-5xl font-black mt-4 mb-6">O Projeto por Trás do Movimento</h2>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
              O "Maio Roxo" tomou forma através da força legislativa. Este vídeo detalha o Projeto de Lei em Santo André, uma iniciativa fundamental para garantir direitos e suporte às pessoas com TPB.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-2 relative aspect-video rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl shadow-purple-200 border-8 border-white group"
            >
              <iframe
                className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/ySxrW9_I-3c"
                title="Projeto de Lei Maio Roxo"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="bg-brand-purple-light/30 p-8 rounded-[2rem] border border-brand-purple-medium/10 flex flex-col"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md flex-shrink-0">
                  <img 
                    src="/assets/vereador_william_lago.png" 
                    alt="Foto Vereador William Lago" 
                    className="w-full h-full object-cover scale-110"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-brand-purple-deep leading-tight">William Lago</h3>
                  <span className="text-[10px] uppercase tracking-wider font-bold text-brand-purple-medium">Vereador Autor</span>
                </div>
              </div>

              <div className="text-sm text-slate-600 space-y-4 flex-grow">
                <p>
                  Advogado e eleito vereador por Santo André com expressiva votação, William Lago é o autor do Projeto de Lei que institui o Maio Roxo na cidade.
                </p>
                <p>
                  Especialista em Processo Civil (PUC-SP), sua atuação é marcada pela defesa da família e pautas essenciais de saúde mental.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <a 
                  href="https://santoandre.splonline.com.br/Arquivo/Documents/PL/61422-202504221720093826078E4XUU(2406).pdf" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-full py-3 bg-brand-purple-dark text-white rounded-xl text-center text-xs font-bold hover:bg-brand-purple-deep transition-all shadow-lg shadow-purple-900/10 flex items-center justify-center gap-2"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  Baixar Projeto de Lei
                </a>
                <a 
                  href="https://santoandre.splonline.com.br/spl/parlamentar.aspx?id=58" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-center text-[10px] text-slate-500 font-bold hover:text-brand-purple-dark transition-colors"
                >
                  Ver Perfil Parlamentar completo
                </a>
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12 text-center"
          >
            <p className="text-slate-500 italic">
              "A política deve ser o instrumento que transforma a dor em direito e suporte."
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
