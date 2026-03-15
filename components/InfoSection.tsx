"use client";
import { motion } from "framer-motion";

export default function InfoSection() {
  const sections = [
    {
      title: "Por que o mês de Maio é Roxo?",
      content: "O Maio Roxo não é apenas uma data no calendário; é um grito de alerta e um pedido de empatia. Este mês é dedicado a dar visibilidade ao Transtorno de Personalidade Borderline (TPB), uma condição mental que afeta milhares de pessoas no Brasil. Nosso objetivo é duplo: informar a sociedade e oferecer apoio àqueles que vivem com o transtorno, seja de forma direta ou como familiares. Romper o estigma começa com o conhecimento. Junte-se a nós nesta causa!"
    }
  ];

  return (
    <section id="maio-roxo" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Título Mobile fora da grid para aparecer primeiro */}
        <div className="md:hidden mb-12 text-center">
           <h3 className="text-4xl font-black text-brand-purple-dark">{sections[0].title}</h3>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl order-2 md:order-1"
          >
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-purple-light rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>
            <img 
              src="/assets/banner_enhanced.png" 
              alt="Conscientização" 
              className="relative z-10 rounded-3xl border-4 border-white object-cover object-right aspect-[4/5] h-[600px] w-full"
            />
          </motion.div>

          <div className="space-y-12 order-3 md:order-2">
            {sections.map((section, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
              >
                <h3 className="text-3xl font-black mb-4 text-brand-purple-dark hidden md:block">{section.title}</h3>
                <p className="text-slate-600 text-lg leading-relaxed">{section.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
