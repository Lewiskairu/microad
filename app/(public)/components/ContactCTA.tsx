"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ContactCTA() {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    company: "",
    service_interest: "BD Consulting",
    message: ""
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit. Please check your connection.");
      }
      
      setStatus("success");
      setFormData({ full_name: "", email: "", phone: "", company: "", service_interest: "BD Consulting", message: "" });
    } catch (error: any) {
      console.error(error);
      setStatus("error");
      setErrorMessage(error.message || "An unexpected error occurred. Please try again or email us directly at waithaka2009@gmail.com.");
    }
  };

  return (
    <section id="contact" className="py-24 bg-navy-secondary relative border-t border-gold-light/20 shadow-[0_-20px_40px_rgba(10,15,44,0.8)] z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-5/12"
          >
            <h2 className="text-sm font-bold tracking-widest uppercase text-gold-light mb-4">Take Action</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-text-primary mb-6">
              Ready to Upgrade Your Architecture?
            </h3>
            <p className="text-text-muted leading-relaxed mb-8">
              Stop bleeding revenue through inefficient processes. Partner with MicroAD to build systems that scale predictably. Fill out the form, and Edward will reach out within 24 hours.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-4 border border-gold-light/10 p-4 bg-navy-primary/50">
                <span className="text-gold-light">📧</span>
                <p className="text-text-primary">waithaka2009@gmail.com</p>
              </div>
              <div className="flex items-center space-x-4 border border-gold-light/10 p-4 bg-navy-primary/50">
                <span className="text-gold-light">📞</span>
                <p className="text-text-primary">+254 723 849 943</p>
              </div>
              <div className="flex items-center space-x-4 border border-gold-light/10 p-4 bg-navy-primary/50">
                <span className="text-gold-light">📍</span>
                <p className="text-text-primary">Nairobi, Kenya</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-7/12"
          >
            <div className="bg-navy-primary p-8 border border-gold-light/20 relative">
              {/* Highlight bar */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold-light to-gold-dark"></div>
              
              <h4 className="text-2xl font-display font-bold text-text-primary mb-6">Request a Strategy Session</h4>
              
              {status === "success" ? (
                <div className="p-6 bg-green-900/20 border border-green-500/50 text-green-400">
                  <h5 className="font-bold mb-2">Message Sent Successfully!</h5>
                  <p>Thank you for reaching out. We will review your requirements and get back to you shortly.</p>
                  <button 
                    onClick={() => setStatus("idle")}
                    className="mt-4 text-sm underline hover:text-green-300"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold tracking-wider text-text-muted mb-2 uppercase">Full Name *</label>
                      <input 
                        required
                        type="text" 
                        name="full_name"
                        value={formData.full_name}
                        onChange={handleChange}
                        className="w-full bg-navy-secondary border border-gold-light/20 focus:border-gold-light outline-none p-3 text-text-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold tracking-wider text-text-muted mb-2 uppercase">Email *</label>
                      <input 
                        required
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-navy-secondary border border-gold-light/20 focus:border-gold-light outline-none p-3 text-text-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold tracking-wider text-text-muted mb-2 uppercase">Company</label>
                      <input 
                        type="text" 
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full bg-navy-secondary border border-gold-light/20 focus:border-gold-light outline-none p-3 text-text-primary transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold tracking-wider text-text-muted mb-2 uppercase">Phone</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-navy-secondary border border-gold-light/20 focus:border-gold-light outline-none p-3 text-text-primary transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold tracking-wider text-text-muted mb-2 uppercase">Service Interest</label>
                    <select 
                      name="service_interest"
                      value={formData.service_interest}
                      onChange={handleChange}
                      className="w-full bg-navy-secondary border border-gold-light/20 focus:border-gold-light outline-none p-3 text-text-primary transition-colors appearance-none"
                    >
                      <option value="BD Consulting">BD Consulting</option>
                      <option value="Sales Outsourcing">Sales Outsourcing</option>
                      <option value="Performance Marketing">Performance Marketing</option>
                      <option value="Sales Optimization">Sales Optimization</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold tracking-wider text-text-muted mb-2 uppercase">Message</label>
                    <textarea 
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full bg-navy-secondary border border-gold-light/20 focus:border-gold-light outline-none p-3 text-text-primary transition-colors resize-none"
                    ></textarea>
                  </div>

                  {status === "error" && (
                    <div className="text-red-400 text-sm border-l-2 border-red-500 pl-3">
                      {errorMessage}
                    </div>
                  )}

                  <button 
                    type="submit" 
                    disabled={status === "loading"}
                    className="w-full py-4 bg-gold-gradient text-navy-primary font-bold tracking-widest uppercase hover:opacity-90 transition-opacity disabled:opacity-50"
                    style={{ background: 'linear-gradient(135deg, #C9A84C, #9B7E36)' }}
                  >
                    {status === "loading" ? "Submitting..." : "Submit Inquiry"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
