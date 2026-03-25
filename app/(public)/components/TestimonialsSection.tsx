"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

// Placeholder data since Supabase isn't hooked up yet
const testimonials = [
  {
    id: 1,
    client_name: "Sarah Jenkins",
    company: "TechFlow SaaS",
    industry: "B2B SaaS",
    quote: "MicroAD completely overhauled our lead generation. We went from struggling to get 3 demos a week to booking 15, consistently.",
    impact_metric: "400% Increase in Demos"
  },
  {
    id: 2,
    client_name: "David Mwangi",
    company: "Apex Real Estate",
    industry: "Real Estate",
    quote: "They don't just talk; they execute. Edward and his team integrated our CRM and ran campaigns that directly led to 4 closed luxury units in month one.",
    impact_metric: "$2.4M Pipeline Generated"
  },
  {
    id: 3,
    client_name: "Elena Rostova",
    company: "PayStream",
    industry: "Fintech",
    quote: "The level of precision in their data tracking is unmatched. We finally know exactly what our Customer Acquisition Cost is.",
    impact_metric: "35% reduction in CAC"
  }
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-24 bg-navy-primary relative">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest uppercase text-gold-light mb-4">Proof of Execution</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-text-primary">What Our Clients Say</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="p-8 bg-navy-secondary border border-gold-light/20 relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-gold-light/10" />
              
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-gold-light/10 text-gold-light text-xs font-bold uppercase tracking-wider mb-4 border border-gold-light/30">
                  {testimonial.impact_metric}
                </span>
                <p className="text-text-muted leading-relaxed italic relative z-10">
                  "{testimonial.quote}"
                </p>
              </div>
              
              <div className="mt-8 border-t border-gold-light/10 pt-4">
                <p className="text-text-primary font-bold">{testimonial.client_name}</p>
                <p className="text-sm text-gold-light">{testimonial.company} — {testimonial.industry}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
