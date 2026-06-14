import { Section, Container } from "../layout/Section";
import { FadeIn } from "../ui/FadeIn";
import { Droplet, Sun, ShieldAlert, Sparkles } from "lucide-react";

export function Styling() {
  return (
    <Section id="styling" theme="light" className="py-32 lg:py-48 border-t border-botanical-text/5">
      <Container>
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 mb-24">
          <FadeIn className="lg:w-1/2">
            <span className="text-botanical-text/40 uppercase tracking-[0.2em] text-[0.65rem] font-bold mb-6 block border-l border-botanical-text/20 pl-4 py-1">
              The Experience
            </span>
            <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] tracking-tight">
              Effortless<br/>presence.
            </h2>
          </FadeIn>
          <FadeIn delay={0.2} className="lg:w-1/2 lg:pt-12">
            <p className="text-xl text-botanical-text/70 leading-relaxed font-light">
              We believe a truly premium environment should be calming, not demanding. Our collection is selected for commanding visual impact with surprisingly resilient and simple maintenance rhythms.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-3 gap-x-12 gap-y-16 border-t border-botanical-text/10 pt-16">
          <FadeIn delay={0.1} className="space-y-6 group">
            <div className="w-16 h-16 bg-botanical-cream rounded-none flex items-center justify-center border border-botanical-text/5 group-hover:bg-botanical-accent transition-colors duration-500">
              <Sun className="w-6 h-6 text-botanical-accent group-hover:text-white transition-colors duration-500" strokeWidth={1} />
            </div>
            <h3 className="font-serif text-3xl">Adaptive Lighting</h3>
            <p className="text-botanical-text/60 leading-relaxed font-light">
              Acclimated in our greenhouses to thrive in typical indoor ambient realities, removing the guesswork from spatial placement.
            </p>
          </FadeIn>
          
          <FadeIn delay={0.2} className="space-y-6 group">
            <div className="w-16 h-16 bg-botanical-cream rounded-none flex items-center justify-center border border-botanical-text/5 group-hover:bg-botanical-accent transition-colors duration-500">
              <Droplet className="w-6 h-6 text-botanical-accent group-hover:text-white transition-colors duration-500" strokeWidth={1} />
            </div>
            <h3 className="font-serif text-3xl">Forgiving Rhythms</h3>
            <p className="text-botanical-text/60 leading-relaxed font-light">
              Drought-tolerant varieties that appreciate drying out. The specimen enhances your life; it does not dictate your schedule.
            </p>
          </FadeIn>

          <FadeIn delay={0.3} className="space-y-6 group">
            <div className="w-16 h-16 bg-botanical-cream rounded-none flex items-center justify-center border border-botanical-text/5 group-hover:bg-botanical-accent transition-colors duration-500">
              <Sparkles className="w-6 h-6 text-botanical-accent group-hover:text-white transition-colors duration-500" strokeWidth={1} />
            </div>
            <h3 className="font-serif text-3xl">White-Glove Arrival</h3>
            <p className="text-botanical-text/60 leading-relaxed font-light">
              Hand-delivered in climate-controlled environments, definitively styled in premium substrate. Ready to command the room instantly.
            </p>
          </FadeIn>
        </div>
      </Container>
    </Section>
  );
}
