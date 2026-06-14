"use client";

import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { Button } from "../ui/Button";

export function Header() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className="fixed top-0 left-0 right-0 z-50 bg-botanical-bg/90 backdrop-blur-md border-b border-botanical-text/5"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 h-24 flex items-center justify-between">
        <div className="font-serif text-2xl tracking-[0.15em] font-medium uppercase text-botanical-text">Aura Botanica</div>
        
        <nav className="hidden md:flex items-center gap-12 text-[0.65rem] font-bold tracking-[0.2em] uppercase text-botanical-text/70">
          <a href="#collection" className="hover:text-botanical-accent transition-colors">Collection</a>
          <a href="#philosophy" className="hover:text-botanical-accent transition-colors">Philosophy</a>
          <a href="#styling" className="hover:text-botanical-accent transition-colors">Styling</a>
        </nav>

        <div className="flex items-center gap-6">
          <button className="p-2 hover:bg-botanical-text/5 rounded-none transition-colors">
            <ShoppingBag className="w-5 h-5" strokeWidth={1} />
          </button>
          <Button variant="primary" size="sm" className="hidden md:flex">
            Shop Catalog
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
