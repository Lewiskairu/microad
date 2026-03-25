"use client";

import { motion } from "framer-motion";
import { Zap, BarChart3, ShieldCheck } from "lucide-react";

const reasons = [
  {
    icon: <Zap className="w-10 h-10 text-gold-light" />,
    title: "No Fluff. Pure Execution",
    description: "We don't sell bloated PDF reports or generic advice. We embed into your business and build the machinery that acquires customers.",
  },
  {
    icon: <BarChart3 className="w-10 h-10 text-gold-light" />,
    title: "Data-Obsessed Engine",
    description: "Every decision is ruthless and metric-driven. If a campaign or process isn't generating pipeline, we kill it and optimize.",
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-gold-light" />,
    title: "Skin in the Game",
    description: "We align our goals directly with your revenue targets. As an execution partner, your ultimate growth is our only metric of success.",
  }
];

export default function WhyMicroAD() {
  return (
    <section id="why-us" className="py-24 bg-navy-secondary relative border-y border-gold-light/10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest uppercase text-gold-light mb-4">The Differentiator</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-text-primary">Why Partner With Us</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="mb-6 p-5 rounded-full bg-navy-primary border border-gold-light/20 shadow-[0_0_20px_rgba(201,168,76,0.1)] group-hover:shadow-[0_0_40px_rgba(201,168,76,0.2)] transition-shadow duration-300">
                {reason.icon}
              </div>
              <h4 className="text-2xl font-bold font-display text-text-primary mb-4">{reason.title}</h4>
              <p className="text-text-muted leading-relaxed max-w-sm">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
