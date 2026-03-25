"use client";

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';

// Lazy load Spline — only loads after main content
const Spline = dynamic(() => import('@splinetool/react-spline'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-32 h-32 border-4 border-gold-light/20 border-t-gold-light rounded-full animate-spin"></div>
    </div>
  )
});

export default function HeroSection() {
  return (
    <section className="relative h-screen bg-navy-primary flex items-center overflow-hidden pt-20">
      
      {/* Background radial gradient for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.05)_0%,rgba(10,15,44,0)_70%)] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center">
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full md:w-1/2 md:pr-12 space-y-8"
        >
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
            We Don't Advise. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-light to-gold-dark italic">
              We Execute.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-text-muted font-body max-w-lg">
            Structured Growth. Measurable Results. The ultimate marketing and sales architecture for fast-growing businesses.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="px-8 py-4 text-sm font-semibold tracking-widest uppercase text-navy-primary hover:scale-105 transition-transform"
              style={{ background: 'linear-gradient(135deg, #C9A84C, #9B7E36)' }}>
              Book a Strategy Session
            </button>
            <button className="px-8 py-4 text-sm font-semibold tracking-widest uppercase text-white border border-white/40 hover:border-gold-light transition-colors">
              View The Execution System ↓
            </button>
          </div>
        </motion.div>

        {/* Right Spline 3D */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="w-full md:w-1/2 h-[50vh] md:h-[80vh] relative mt-12 md:mt-0"
        >
          {/* A generic public spline URL to demonstrate the rotating monolith */}
          <Spline
            scene="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode"
            className="w-full h-full"
          />
        </motion.div>

      </div>
    </section>
  );
}
