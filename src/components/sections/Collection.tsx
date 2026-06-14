import { Section, Container } from "../layout/Section";
import { FadeIn } from "../ui/FadeIn";
import { Button } from "../ui/Button";
import Image from "next/image";

const plants = [
  {
    id: 1,
    name: "Ficus Elastica 'Robusta'",
    description: "Deep, leathery leaves presenting a striking, nearly black silhouette. A quiet sentinel for modern minimalist corners.",
    price: "$145",
    image: "/flower/images/collection-1.png"
  },
  {
    id: 2,
    name: "Strelitzia Nicolai",
    description: "Dramatic architectural scale. Transforms empty walls into a commanding statement of botanical vitality.",
    price: "$280",
    image: "/flower/images/collection-2.png"
  },
  {
    id: 3,
    name: "Monstera Deliciosa 'Albo'",
    description: "Extremely rare variegation. Every leaf unfolds as a unique, irreplaceable canvas of porcelain and forest green.",
    price: "$450",
    image: "/flower/images/collection-3.png"
  }
];

export function Collection() {
  return (
    <Section id="collection" theme="cream" className="py-32 lg:py-48">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8 border-b border-botanical-text/10 pb-12">
          <FadeIn className="max-w-2xl">
            <span className="text-botanical-muted uppercase tracking-[0.2em] text-[0.65rem] font-bold mb-6 block">The Curated Series</span>
            <h2 className="font-serif text-5xl md:text-6xl leading-[1.1] tracking-tight">The Masterpiece<br />Collection</h2>
          </FadeIn>
          <FadeIn delay={0.2} className="max-w-md hidden md:block">
            <p className="text-botanical-text/60 text-lg font-light leading-relaxed mb-8">Specimens explicitly chosen for their immediate impact and enduring elegance in strictly indoor environments.</p>
            <Button variant="outline">View All Species</Button>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {plants.map((plant, index) => (
            <FadeIn key={plant.id} delay={0.1 * (index + 1)} className="group cursor-pointer">
              <div className="aspect-[3/4] bg-botanical-surface relative overflow-hidden mb-8 botanical-border shadow-sm">
                <Image 
                  src={plant.image} 
                  alt={plant.name} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-[1.5s] ease-[0.16,1,0.3,1] group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-[1.5s] ease-[0.16,1,0.3,1]" />
                <div className="absolute top-6 right-6 bg-botanical-surface/90 backdrop-blur-md text-[0.6rem] uppercase tracking-[0.2em] px-4 py-2 text-botanical-text font-bold z-10">Available</div>
              </div>
              <div className="flex flex-col mb-4">
                <span className="font-sans font-bold text-botanical-text/40 text-[0.65rem] uppercase tracking-[0.2em] mb-3">{plant.price}</span>
                <h3 className="font-serif text-3xl font-normal tracking-wide group-hover:text-botanical-accent transition-colors duration-500">{plant.name}</h3>
              </div>
              <p className="text-sm text-botanical-text/60 leading-relaxed font-light max-w-[95%]">
                {plant.description}
              </p>
            </FadeIn>
          ))}
        </div>
        
        <div className="mt-16 md:hidden">
            <Button variant="outline" className="w-full">View All Species</Button>
        </div>
      </Container>
    </Section>
  );
}
