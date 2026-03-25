import Link from 'next/link';
import { LayoutDashboard, Users, UserSquare2, FolderKanban, FileText, MessageSquareQuote, Wrench, Settings, LogOut } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-navy-primary text-text-primary overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-navy-secondary border-r border-gold-light/20 flex flex-col shrink-0">
        <div className="p-6 border-b border-gold-light/20">
          <Link href="/admin" className="text-2xl font-display font-bold text-text-primary tracking-wide">
            Micro<span className="text-gold-light">AD</span>
          </Link>
          <span className="block text-xs font-bold text-gold-light uppercase tracking-widest mt-1">Admin Portal</span>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto custom-scrollbar">
          <NavItem href="/admin" icon={<LayoutDashboard size={20} />} label="Dashboard" />
          <NavItem href="/admin/leads" icon={<Users size={20} />} label="Leads" />
          <NavItem href="/admin/clients" icon={<UserSquare2 size={20} />} label="Clients" />
          <NavItem href="/admin/projects" icon={<FolderKanban size={20} />} label="Projects" />
          <NavItem href="/admin/reports" icon={<FileText size={20} />} label="Reports" />
          <NavItem href="/admin/testimonials" icon={<MessageSquareQuote size={20} />} label="Testimonials" />
          <NavItem href="/admin/services" icon={<Wrench size={20} />} label="Services" />
        </nav>
        
        <div className="p-4 border-t border-gold-light/20 space-y-2">
          <NavItem href="/admin/settings" icon={<Settings size={20} />} label="Settings" />
          <button className="flex w-full items-center px-4 py-3 text-sm font-semibold rounded text-text-muted hover:bg-gold-light/10 hover:text-gold-light transition-colors text-left">
            <LogOut size={20} className="mr-3 text-red-400" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-navy-primary p-8 custom-scrollbar">
        {children}
      </main>
    </div>
  );
}

function NavItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href} className="flex items-center px-4 py-3 text-sm font-semibold rounded text-text-muted hover:bg-gold-light/10 hover:text-gold-light hover:translate-x-1 transition-all">
      <span className="mr-3">{icon}</span>
      {label}
    </Link>
  );
}
