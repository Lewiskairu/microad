"use client";

import { motion } from "framer-motion";
import { MonitorSmartphone, HeartPulse, Building, PlaneTakeoff, ShoppingCart, Landmark } from "lucide-react";

const industries = [
  { name: "B2B SaaS", icon: <MonitorSmartphone className="w-8 h-8" /> },
  { name: "HealthTech", icon: <HeartPulse className="w-8 h-8" /> },
  { name: "Real Estate", icon: <Building className="w-8 h-8" /> },
  { name: "Logistics", icon: <PlaneTakeoff className="w-8 h-8" /> },
  { name: "E-Commerce", icon: <ShoppingCart className="w-8 h-8" /> },
  { name: "Fintech", icon: <Landmark className="w-8 h-8" /> },
];

export default function IndustriesSection() {
  return (
    <section id="industries" className="py-24 bg-navy-primary relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-gold-light/5 to-transparent pointer-events-none" />

      <div className="container mx-auto px-6 flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest uppercase text-gold-light mb-4">Domain Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-text-primary">Industries We Scale</h3>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 w-full max-w-4xl">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center p-8 bg-navy-secondary border border-transparent hover:border-gold-light/40 hover:bg-navy-secondary/80 transition-all duration-300 rounded-sm group cursor-default"
            >
              <div className="text-gold-dark group-hover:text-gold-light transition-colors duration-300 mb-4 group-hover:-translate-y-2 transform">
                {industry.icon}
              </div>
              <h4 className="text-text-primary font-semibold tracking-wider uppercase text-sm">{industry.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
