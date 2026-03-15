export default function Footer() {
  return (
    <footer className="bg-brand-purple-deep text-white py-16">
      <div className="container mx-auto px-6 grid md:grid-cols-3 gap-12 text-center md:text-left">
        <div>
          <h4 className="text-white text-xl font-bold mb-6">Mundo Borderline</h4>
          <p className="text-brand-purple-light/70 leading-relaxed italic">
            "Compreender para acolher. <br />Juntos contra o estigma."
          </p>
        </div>
        <div>
          <h4 className="text-white text-lg font-bold mb-6">Conecte-se</h4>
          <p className="text-brand-purple-light/70 mb-6 font-medium">
            Siga-nos para mais informações e apoio.
          </p>
          <div className="flex justify-center md:justify-start gap-4">
            <a href="https://www.instagram.com/marylopes.7/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-brand-purple-light hover:text-brand-purple-dark transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center text-sm text-brand-purple-light/40">
        © {new Date().getFullYear()} Mundo Borderline. Todos os direitos reservados.
      </div>
    </footer>
  );
}
