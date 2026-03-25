"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isScrolled ? "bg-navy-primary/95 backdrop-blur-md border-b border-gold-light/20" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-display font-bold text-text-primary tracking-wide">
          Micro<span className="text-gold-light">AD</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold tracking-wider uppercase text-text-primary">
          <Link href="#architecture" className="hover:text-gold-light transition-colors">Architecture</Link>
          <Link href="#services" className="hover:text-gold-light transition-colors">Services</Link>
          <Link href="#why-us" className="hover:text-gold-light transition-colors">Why</Link>
          <Link href="#contact" className="px-6 py-2 border border-gold-light/40 hover:border-gold-light text-gold-light transition-colors">
            Book Strategy
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-text-primary"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-navy-primary border-b border-gold-light/20">
          <nav className="flex flex-col px-6 py-4 space-y-4 text-sm font-semibold tracking-wider uppercase text-text-primary">
            <Link href="#architecture" onClick={() => setIsMobileMenuOpen(false)}>Architecture</Link>
            <Link href="#services" onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
            <Link href="#why-us" onClick={() => setIsMobileMenuOpen(false)}>Why Us</Link>
            <Link href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="text-gold-light">Book Strategy</Link>
          </nav>
        </div>
      )}
    </motion.header>
  );
}
