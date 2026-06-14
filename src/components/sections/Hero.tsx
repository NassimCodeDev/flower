import { Section, Container } from "../layout/Section";
import { FadeIn } from "../ui/FadeIn";
import { Stagger, StaggerItem } from "../ui/Stagger";
import { Button } from "../ui/Button";
import Image from "next/image";

export function Hero() {
  return (
    <Section className="min-h-screen flex items-center pt-24" padded={false}>
      <Container className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        <Stagger staggerDelay={0.15} amount="all" className="max-w-2xl relative z-10">
          <StaggerItem>
            <span className="text-botanical-muted uppercase tracking-[0.2em] text-[0.65rem] font-bold mb-8 block border-l border-botanical-muted/40 pl-4 py-1">
              Living Architecture
            </span>
          </StaggerItem>
          <StaggerItem>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-[6.5rem] leading-[0.9] tracking-tight mb-8">
              Botanical sculptures for curated space.
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p className="text-lg md:text-xl text-botanical-text/60 mb-12 max-w-lg leading-relaxed font-light">
              Beyond standard nurseries. We source, age, and style exceptional plant life. These are commanding living art pieces destined to redefine your interior.
            </p>
          </StaggerItem>
          <StaggerItem>
            <div className="flex items-center gap-6">
              <Button withArrow size="lg">Acquire Specimen</Button>
              <Button variant="ghost" size="lg">The Catalog</Button>
            </div>
          </StaggerItem>
        </Stagger>

        <FadeIn delay={0.6} direction="left" className="relative h-[65vh] lg:h-[85vh] w-full rounded-none overflow-hidden group">
          <div className="absolute inset-0 bg-botanical-cream" />
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Pedestal & Image */}
            <div className="w-[85%] h-[90%] bg-botanical-surface-dark shadow-[20px_40px_80px_rgba(0,0,0,0.15)] relative overflow-hidden flex flex-col items-center justify-end group-hover:shadow-[20px_50px_100px_rgba(0,0,0,0.2)] transition-shadow duration-1000">
              <Image 
                src="/flower/images/hero.png" 
                alt="Botanical Sculpture" 
                fill 
                className="object-cover transition-transform duration-[1.5s] ease-[0.16,1,0.3,1] group-hover:scale-105 opacity-95"
              />
            </div>
          </div>
        </FadeIn>
      </Container>
    </Section>
  );
}
