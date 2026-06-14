import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Philosophy } from "@/components/sections/Philosophy";
import { Collection } from "@/components/sections/Collection";
import { Styling } from "@/components/sections/Styling";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="flex flex-col w-full relative">
      <Header />
      <Hero />
      <Philosophy />
      <Collection />
      <Styling />
      <Footer />
    </main>
  );
}
