"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery & Audit",
    description: "We analyze your current sales processes, marketing bottlenecks, and architecture to identify immediate growth levers.",
  },
  {
    number: "02",
    title: "Systems Planning",
    description: "We design a custom, scalable architecture integrating your CRM, lead generation, and performance tracking.",
  },
  {
    number: "03",
    title: "Relentless Execution",
    description: "We deploy the systems, launch campaigns, and handle the heavy lifting while you focus on closing.",
  },
  {
    number: "04",
    title: "Optimization & Scaling",
    description: "Continuous A/B testing, data analysis, and refinement to maximize ROI and scale your operations.",
  }
];

export default function ExecutionSteps() {
  return (
    <section id="architecture" className="py-24 bg-navy-primary relative border-t border-gold-light/10">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-sm font-bold tracking-widest uppercase text-gold-light mb-4">The Methodology</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-text-primary">Execution Architecture</h3>
          <p className="mt-6 text-text-muted max-w-2xl mx-auto">
            A battle-tested 4-step framework designed to transform chaotic operations into predictable revenue engines.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative p-8 bg-navy-secondary border border-gold-light/20 hover:border-gold-light transition-colors group"
            >
              {/* Background Glow Effect on Hover */}
              <div className="absolute inset-0 bg-gold-light/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              
              <div className="text-6xl font-display font-bold text-navy-primary text-stroke-gold opacity-30 mb-6 group-hover:opacity-100 group-hover:text-gold-light transition-all duration-300">
                {step.number}
              </div>
              
              <h4 className="text-2xl font-bold font-display text-text-primary mb-4 relative z-10">
                {step.title}
              </h4>
              <p className="text-text-muted leading-relaxed relative z-10">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
