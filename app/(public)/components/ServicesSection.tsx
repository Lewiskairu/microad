"use client";

import { motion } from "framer-motion";
import { Building2, Search, Target, TrendingUp } from "lucide-react";

const services = [
  {
    icon: <Building2 className="w-8 h-8 text-gold-light" />,
    title: "B2B Consulting",
    description: "Strategic advisory for enterprise structuring and business development processes.",
    features: ["Market Positioning", "Go-To-Market Strategy", "Process Mapping"]
  },
  {
    icon: <Target className="w-8 h-8 text-gold-light" />,
    title: "Sales Outsourcing",
    description: "A dedicated remote team to handle outbound prospecting, qualifying, and closing.",
    features: ["Dedicated SDRs", "Lead Qualification", "Fractional Sales Leadership"]
  },
  {
    icon: <Search className="w-8 h-8 text-gold-light" />,
    title: "Performance Marketing",
    description: "Data-driven paid media campaigns designed strictly for measurable conversions.",
    features: ["Google Ads", "LinkedIn B2B Ads", "Conversion Rate Optimization"]
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-gold-light" />,
    title: "Sales Optimization",
    description: "Auditing and upgrading your existing sales machinery for maximum efficiency.",
    features: ["CRM Implementation", "Sales Script Refinement", "Performance Audits"]
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-navy-primary relative">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-end mb-16"
        >
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold tracking-widest uppercase text-gold-light mb-4">Capabilities</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-text-primary">What We Deploy</h3>
          </div>
          <p className="text-text-muted max-w-sm mt-6 md:mt-0 text-right hidden md:block border-l border-gold-light/30 pl-6">
            We don't sell vanity metrics. We build robust systems that generate pipeline and convert.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-10 bg-navy-secondary border-t-2 border-gold-light/40 hover:border-gold-light shadow-lg hover:shadow-[0_0_30px_rgba(201,168,76,0.15)] transition-all duration-300 group"
            >
              <div className="mb-6 p-4 bg-navy-primary inline-block rounded border border-gold-light/20 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h4 className="text-2xl font-bold font-display text-text-primary mb-4">{service.title}</h4>
              <p className="text-text-muted mb-6">{service.description}</p>
              
              <ul className="space-y-2">
                {service.features.map(feature => (
                  <li key={feature} className="flex items-center text-sm text-text-muted mix-blend-screen">
                    <span className="w-1.5 h-1.5 bg-gold-light rounded-full mr-3.5"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
