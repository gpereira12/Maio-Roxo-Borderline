import Header from "@/components/Header";
import Hero from "@/components/Hero";
import InfoSection from "@/components/InfoSection";
import AuthorSection from "@/components/AuthorSection";
import BooksSection from "@/components/BooksSection";
import VideoSection from "@/components/VideoSection";
import Footer from "@/components/Footer";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Maio Roxo | Conscientização do Transtorno de Personalidade Borderline",
  description: "Campanha Maio Roxo: Compreender para acolher. Informações, apoio e recursos sobre o Transtorno de Personalidade Borderline (TPB).",
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      
      {/* Seção Informativa */}
      <InfoSection />
      <AuthorSection />

      {/* Seção de Sintomas/Apoio Rápido */}
      <section id="tpb" className="py-24 bg-brand-purple-dark text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-purple-medium/20 rounded-full blur-[100px]"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-white text-4xl md:text-5xl font-black mb-6">O Transtorno de Personalidade Borderline (TPB)</h2>
            <p className="text-xl text-brand-purple-light/90 leading-relaxed mb-12 max-w-3xl mx-auto">
              O TPB é caracterizado por um padrão de instabilidade nas relações interpessoais, na autoimagem e nos afetos, com uma impulsividade marcante. É um transtorno doloroso, mas com tratamento e suporte adequados, é possível levar uma vida plena e equilibrada.
            </p>
            <div className="grid sm:grid-cols-3 gap-8">
              {[
                { t: "Apoio Emocional", d: "Relações intensas e instáveis." },
                { t: "Identidade", d: "Dificuldade em definir quem se é." },
                { t: "Impulsividade", d: "Ações guiadas por emoções fortes." }
              ].map((item, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl border border-white/10">
                  <h4 className="text-white text-xl font-bold mb-2">{item.t}</h4>
                  <p className="text-sm text-brand-purple-light/60">{item.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <VideoSection />
      <BooksSection />
      
      {/* Seção CTA Final */}
      <section className="py-24 bg-white text-center">
        <div className="container mx-auto px-6">
           <div className="bg-brand-purple-light/30 rounded-[4rem] p-12 md:p-20 border border-brand-purple-medium/10">
              <h2 className="text-4xl md:text-5xl font-black mb-6">Precisa de ajuda agora?</h2>
              <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
                Se você ou alguém que você conhece está passando por uma crise, entre em contato com o <strong>CVV (188)</strong>. O atendimento é gratuito e 24h.
              </p>
              <a href="tel:188" className="btn-primary px-12 py-4 text-xl">
                Ligar para 188
              </a>
           </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
