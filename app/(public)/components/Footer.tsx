import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-navy-secondary border-t border-gold-light/20 py-12 text-sm text-text-muted">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2">
          <Link href="/" className="text-2xl font-display font-bold text-text-primary tracking-wide mb-4 inline-block">
            Micro<span className="text-gold-light">AD</span>
          </Link>
          <p className="max-w-md mt-2">
            Structured Growth. Measurable Results.<br />
            The ultimate marketing and sales architecture for fast-growing businesses.
          </p>
        </div>
        
        <div>
          <h4 className="text-text-primary font-bold uppercase tracking-widest mb-4">Company</h4>
          <ul className="space-y-2">
            <li><Link href="#about" className="hover:text-gold-light transition-colors">About Us</Link></li>
            <li><Link href="#services" className="hover:text-gold-light transition-colors">Services</Link></li>
            <li><Link href="#contact" className="hover:text-gold-light transition-colors">Contact</Link></li>
            <li><Link href="/login" className="hover:text-gold-light transition-colors">Client Portal</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-text-primary font-bold uppercase tracking-widest mb-4">Contact</h4>
          <ul className="space-y-2">
            <li>Edward Waithaka Maina</li>
            <li>Nairobi, Kenya</li>
            <li>waithaka2009@gmail.com</li>
            <li>+254 723 849 943</li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-6 mt-12 pt-8 border-t border-gold-light/10 text-center md:text-left flex flex-col md:flex-row justify-between items-center">
        <p>&copy; {new Date().getFullYear()} MicroAD Agencies. All rights reserved.</p>
        <p className="mt-2 md:mt-0 font-display italic text-gold-light/80 text-lg">We don't advise. We execute.</p>
      </div>
    </footer>
  );
}
