import { Section, Container } from "../layout/Section";
import { FadeIn } from "../ui/FadeIn";
import Image from "next/image";

export function Philosophy() {
  return (
    <Section theme="dark" id="philosophy" className="py-32 lg:py-56 !bg-[#0C0E0D]">
      <Container>
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <FadeIn direction="right" className="space-y-12">
            <div>
              <span className="text-white/40 uppercase tracking-[0.2em] text-[0.65rem] font-bold mb-6 block border-l border-white/20 pl-4 py-1">
                The Philosophy
              </span>
              <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] tracking-tight">
                Beyond standard nurseries. We curate living art.
              </h2>
            </div>
            <div className="space-y-8 text-botanical-bg/70 text-lg md:text-xl font-light leading-relaxed max-w-lg">
              <p>
                True interior elegance isn’t achieved with generic greenery. It requires sculptural form, distinctive texture, and a commanding presence that alters the gravity of a room.
              </p>
              <p>
                Every plant in our collection is meticulously cultivated to serve as a focal point. We bypass common cultivars to bring you specimens with profound character—grown slowly, aged beautifully, and ready to complete your space.
              </p>
            </div>
            <div className="pt-10 botanical-border border-t border-white/10 flex gap-16">
              <div>
                <div className="font-serif text-5xl text-white mb-3">12<span className="text-3xl text-white/50">+</span></div>
                <div className="text-[0.65rem] text-white/40 uppercase tracking-[0.2em] font-bold">Months In Cultivation</div>
              </div>
              <div>
                <div className="font-serif text-5xl text-white mb-3">1<span className="text-3xl text-white/50">%</span></div>
                <div className="text-[0.65rem] text-white/40 uppercase tracking-[0.2em] font-bold">Selection Rate</div>
              </div>
            </div>
          </FadeIn>
          <FadeIn delay={0.3} direction="left" className="relative aspect-square md:aspect-[4/5] bg-[#141815] w-full rounded-none overflow-hidden group shadow-2xl">
            {/* Visual representation replaced with actual image */}
            <div className="absolute inset-0 flex flex-col justify-end p-8">
               <div className="w-full h-full border border-white/5 flex items-center justify-center relative overflow-hidden bg-[#0C0E0D]">
                <div className="w-[90%] h-[90%] relative z-10 flex flex-col items-center justify-center overflow-hidden transition-transform duration-[1.5s] ease-[0.16,1,0.3,1] group-hover:scale-105 shadow-[0_30px_60px_rgba(0,0,0,0.8)]">
                  <Image 
                    src="/flower/images/philosophy.png" 
                    alt="Rare Botanical Specimen" 
                    fill 
                    className="object-cover opacity-90 transition-opacity duration-1000 group-hover:opacity-100"
                  />
                </div>
               </div>
            </div>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
