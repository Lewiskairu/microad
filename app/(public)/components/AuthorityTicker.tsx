"use client";

import { motion } from "framer-motion";

const authorities = [
  "B2B SaaS", "Real Estate", "Fintech", "HealthTech", 
  "E-Commerce", "Logistics", "EdTech", "AgriTech",
  "B2B SaaS", "Real Estate", "Fintech", "HealthTech", // Duplicated for seamless loop
];

export default function AuthorityTicker() {
  return (
    <div className="w-full py-6 bg-navy-secondary border-y border-gold-light/20 overflow-hidden flex items-center">
      <div className="container mx-auto px-6 flex items-center justify-center md:justify-start overflow-hidden">
        <span className="hidden md:inline-block text-gold-light font-bold uppercase tracking-widest text-xs mr-8 shrink-0 relative z-10 bg-navy-secondary pr-4">
          Trusted In
        </span>
        
        {/* Scrolling Ticker */}
        <div className="flex overflow-hidden relative w-full [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <motion.div
            className="flex whitespace-nowrap"
            animate={{ x: [0, -1000] }}
            transition={{ 
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25,
                ease: "linear",
              },
            }}
          >
            {authorities.map((item, index) => (
              <div 
                key={index}
                className="mx-8 text-text-muted font-display text-xl uppercase tracking-wider relative flex items-center"
              >
                <span className="w-2 h-2 rounded-full bg-gold-dark/50 mr-8 absolute -left-12 top-1/2 -translate-y-1/2"></span>
                {item}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
