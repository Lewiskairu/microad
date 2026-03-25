"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Integrate Supabase Auth here in the future
    setTimeout(() => {
      // Mock success for now since Supabase isn't configured
      window.location.href = "/admin";
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-navy-primary flex items-center justify-center p-6 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.05)_0%,rgba(10,15,44,0)_70%)]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md bg-navy-secondary border border-gold-light/20 p-8 shadow-2xl"
      >
        <div className="text-center mb-8">
          <Link href="/" className="text-3xl font-display font-bold text-text-primary tracking-wide">
            Micro<span className="text-gold-light">AD</span>
          </Link>
          <p className="text-text-muted mt-2 uppercase tracking-widest text-sm font-bold">Secure Portal</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold tracking-wider text-text-muted mb-2 uppercase">Email</label>
            <input 
              required
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-navy-primary border border-gold-light/20 focus:border-gold-light outline-none p-3 text-text-primary transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm font-bold tracking-wider text-text-muted mb-2 uppercase">Password</label>
            <input 
              required
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-navy-primary border border-gold-light/20 focus:border-gold-light outline-none p-3 text-text-primary transition-colors"
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-4 bg-gold-gradient text-navy-primary font-bold tracking-widest uppercase hover:opacity-90 transition-opacity disabled:opacity-50 mt-4"
            style={{ background: 'linear-gradient(135deg, #C9A84C, #9B7E36)' }}
          >
            {loading ? "Authenticating..." : "Access Portal"}
          </button>
        </form>
        
        <div className="mt-6 text-center text-sm text-text-muted">
          Only authorized MicroAD clients and personnel may access this system.
        </div>
      </motion.div>
    </div>
  );
}
