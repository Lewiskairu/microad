export default function AdminDashboard() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-text-primary">Admin Overview</h1>
          <p className="text-text-muted mt-2">Welcome back. Here's what's happening today.</p>
        </div>
        <button className="px-6 py-2 text-navy-primary font-bold tracking-widest uppercase text-sm hover:opacity-90 transition-opacity" style={{ background: 'linear-gradient(135deg, #C9A84C, #9B7E36)' }}>
          Download Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Leads" value="142" />
        <StatCard title="Active Projects" value="12" />
        <StatCard title="Total Clients" value="48" />
        <StatCard title="Pipeline Est." value="$42.5K" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-navy-secondary border border-gold-light/20 p-6 shadow-lg">
          <h3 className="text-lg font-bold font-display text-text-primary mb-4 border-b border-gold-light/20 pb-4">Recent Leads</h3>
          <div className="space-y-4 py-8 flex flex-col items-center justify-center text-center">
            <span className="text-gold-light/50 text-4xl mb-4">📭</span>
            <p className="text-text-muted italic">Connect Supabase to view live leads data.</p>
          </div>
        </div>
        
        <div className="bg-navy-secondary border border-gold-light/20 p-6 shadow-lg">
          <h3 className="text-lg font-bold font-display text-text-primary mb-4 border-b border-gold-light/20 pb-4">Project Status</h3>
          <div className="space-y-4 py-8 flex flex-col items-center justify-center text-center">
            <span className="text-gold-light/50 text-4xl mb-4">📊</span>
            <p className="text-text-muted italic">Connect Supabase to view projects.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value }: { title: string; value: string }) {
  return (
    <div className="bg-navy-secondary border border-gold-light/20 p-6 relative overflow-hidden group hover:border-gold-light/50 transition-colors shadow-md">
      <div className="absolute top-0 right-0 w-24 h-24 bg-gold-light/5 rounded-full -mr-12 -mt-12 transition-transform duration-500 group-hover:scale-150" />
      <h3 className="text-text-muted text-xs font-bold tracking-widest uppercase mb-2 relative z-10">{title}</h3>
      <p className="text-4xl font-display font-bold text-text-primary relative z-10">{value}</p>
    </div>
  );
}
