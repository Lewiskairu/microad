"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function FounderStatement() {
  return (
    <section id="about" className="py-24 bg-navy-secondary relative border-y border-gold-light/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left: Image Placeholder */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-5/12"
          >
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-gold-light/20 translate-x-4 translate-y-4 border border-gold-light/40 z-0"></div>
              {/* Replace with actual image later */}
              <div className="absolute inset-0 bg-navy-primary border border-gold-light/20 z-10 flex items-center justify-center p-8 text-center text-text-muted">
                <p className="font-display italic text-2xl">Founder Image<br/>(Edward Waithaka Maina)</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Statement Text */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-7/12"
          >
            <h2 className="text-sm font-bold tracking-widest uppercase text-gold-light mb-4">A Message from the Founder</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-text-primary mb-8 leading-tight">
              We built the agency <br/>
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-gold-light to-gold-dark">
                we wished existed.
              </span>
            </h3>
            
            <div className="space-y-6 text-text-muted text-lg leading-relaxed">
              <p>
                The B2B space is saturated with generic marketers who sell you vanity metrics—clicks, impressions, and "brand awareness." They demand retainers without guaranteeing a single qualified meeting.
              </p>
              <p>
                <strong className="text-text-primary font-semibold">MicroAD Agencies</strong> was born out of frustration with this exact model. Experience taught us that businesses don't need advice; they need execution. They need robust, scalable architecture that predictably turns cold attention into signed contracts.
              </p>
              <p>
                When you partner with us, we don't just run ads. We rebuild your sales machinery, align ourselves directly with your revenue targets, and execute relentlessly. If you're ready to stop guessing and start scaling, let's talk.
              </p>
            </div>
            
            <div className="mt-10">
              <p className="font-display text-2xl font-bold text-text-primary">Edward Waithaka Maina</p>
              <p className="text-gold-light text-sm tracking-widest uppercase mt-1">Founder, MicroAD Agencies</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
