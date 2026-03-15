"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const books = [
  {
    title: "Espaço entre Lugares",
    author: "Mariana Frizanco",
    description: "Pessoas com transtorno de personalidade borderline não são o rótulo que carregam. São, antes de tudo, seres humanos sensíveis, intensos, apaixonados pela vida mesmo quando a vida dói. São pessoas boas. E, talvez, justamente por sentirem tudo em excesso, têm o poder de transformar o mundo ao seu redor. Espaços entre lugares é um livro escrito a partir dessa sensibilidade. Neste livro, Mariana não pediu licença para existir, apenas escreveu. Com coragem. Com beleza. Com verdade. Neste mergulho profundo em sua própria alma, Mari convida cada leitor a enxergar luz nas rachaduras, poesia nos espaços vazios, e sentido até nas dores mais difíceis de nomear. Se você, como ela, carrega o peso de um diagnóstico ou já pensou em desistir, saiba: a sua vida importa. Você importa. Este livro existe por isso para lembrar que há sempre um espaço entre os lugares mais escuros, onde ainda é possível respirar.",
    image: "/assets/books/espaco/mockup_3d.avif",
    link: "https://amzn.to/3NjlMAA",
    color: "bg-purple-100"
  },
  {
    title: "Vivendo na Borda",
    author: "Mary Lopes",
    description: "O livro não tem a finalidade de realizar um autodiagnostico. Espero conscientizar a sociedade sobre este transtorno tão complexo e tão pouco conhecido, ainda.\n\nAs pessoas com Borderline têm dificuldade para compreender a si mesmas e seus laços afetivos. Portanto, é condição grave que afeta, sobretudo, a autoimagem, o controle emocional e os relacionamentos interpessoais e é caracterizado por um padrão de comportamento hipersensível e impulsivo.",
    image: "/assets/books/vivendo/mockup_3d.avif",
    link: "https://amzn.to/3Ny3dIZ",
    color: "bg-slate-100"
  }
];

export default function BooksSection() {
  const [selectedBook, setSelectedBook] = useState<typeof books[0] | null>(null);

  return (
    <section id="livraria" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-6 text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black mb-4">Conhecimento é Poder</h2>
        <p className="text-slate-600 text-lg max-w-2xl mx-auto">
          A leitura é uma ferramenta poderosa para o autoconhecimento e para a educação de familiares e cuidadores.
        </p>
      </div>

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-8">
        {books.map((book, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.2 }}
            className={`rounded-[3rem] p-8 md:p-10 flex flex-col gap-6 ${book.color} shadow-sm border border-black/5 overflow-hidden transition-all hover:shadow-2xl hover:shadow-purple-200 group relative`}
          >
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="w-full md:w-1/2 relative">
                <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl group-hover:bg-purple-300/30 transition-colors"></div>
                <img 
                  src={book.image} 
                  alt={book.title} 
                  className="relative z-10 w-full max-w-[200px] mx-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)] group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="w-full md:w-1/2 text-left">
                <span className="text-xs font-bold text-brand-purple-dark uppercase tracking-widest">{book.author}</span>
                <h3 className="text-2xl font-black mt-2 mb-2 leading-tight">{book.title}</h3>

                <p className="text-slate-600 mb-6 leading-relaxed line-clamp-3 text-sm">
                  {book.description}
                </p>
                <div className="flex flex-col gap-3">
                  <button 
                    onClick={() => setSelectedBook(book)}
                    className="text-brand-purple-dark font-bold text-sm hover:underline text-left"
                  >
                    Ler mais →
                  </button>
                  <a href={book.link} target="_blank" rel="noopener noreferrer" className="btn-primary py-2 text-sm text-center">
                    Comprar na Amazon
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {selectedBook && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[2.5rem] p-8 md:p-12 max-w-2xl w-full relative shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedBook(null)}
                className="absolute top-6 right-8 text-slate-400 hover:text-brand-purple-dark transition-colors text-2xl"
              >
                ✕
              </button>
              
              <div className="flex flex-col md:flex-row gap-8 items-start mb-8">
                <img 
                  src={selectedBook.image} 
                  alt={selectedBook.title} 
                  className="w-32 drop-shadow-xl"
                />
                <div>
                  <span className="text-xs font-bold text-brand-purple-medium uppercase tracking-widest">{selectedBook.author}</span>
                  <h3 className="text-3xl font-black mt-1">{selectedBook.title}</h3>
                </div>
              </div>
              
              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 leading-relaxed text-lg whitespace-pre-wrap">
                  {selectedBook.description}
                </p>
              </div>
              
              <div className="mt-10 pt-8 border-t border-slate-100">
                <a href={selectedBook.link} target="_blank" rel="noopener noreferrer" className="btn-primary inline-block px-10">
                  Comprar na Amazon
                </a>
              </div>
            </motion.div>
            
            {/* Click outside to close */}
            <div className="absolute inset-0 z-[-1]" onClick={() => setSelectedBook(null)}></div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
