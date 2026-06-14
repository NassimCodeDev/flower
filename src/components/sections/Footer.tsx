import { Container } from "../layout/Section";

export function Footer() {
  return (
    <footer className="bg-[#0C0E0D] text-white pt-32 pb-16 border-t border-white/5">
      <Container>
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 mb-32">
          <div className="lg:col-span-5">
            <div className="font-serif text-4xl tracking-widest uppercase mb-10">Aura Botanica</div>
            <p className="text-white/40 max-w-sm leading-relaxed mb-12 font-light text-lg">
              Redefining interior greenery. Art-directed, slowly cultivated specimens for the modern sanctuary.
            </p>
            <div className="flex gap-8 text-[0.65rem] uppercase tracking-[0.2em] font-bold text-white/50">
              <a href="#" className="hover:text-white transition-colors duration-300">Instagram</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Pinterest</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Journal</a>
            </div>
          </div>
          
          <div className="lg:col-start-8 lg:col-span-2">
            <h4 className="font-bold tracking-[0.2em] text-[0.65rem] mb-8 uppercase text-white/30">Collection</h4>
            <ul className="space-y-5 text-white/60 font-light">
              <li><a href="#" className="hover:text-white transition-colors duration-300 inline-block">Large Statements</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300 inline-block">Desk & Console</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300 inline-block">Rare Cultivars</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300 inline-block">Premium Pots</a></li>
            </ul>
          </div>
          
          <div className="lg:col-span-2 lg:col-start-11">
            <h4 className="font-bold tracking-[0.2em] text-[0.65rem] mb-8 uppercase text-white/30">Support</h4>
            <ul className="space-y-5 text-white/60 font-light">
              <li><a href="#" className="hover:text-white transition-colors duration-300 inline-block">Care Library</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300 inline-block">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300 inline-block">Contact</a></li>
              <li><a href="#" className="hover:text-white transition-colors duration-300 inline-block">FAQ</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-12 flex flex-col md:flex-row items-center justify-between text-[0.65rem] uppercase tracking-[0.15em] text-white/30 font-bold">
          <p>© {new Date().getFullYear()} Aura Botanica. All Rights Reserved.</p>
          <div className="flex gap-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
