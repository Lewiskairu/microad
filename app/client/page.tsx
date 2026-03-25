export default function ClientDashboard() {
  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold text-text-primary">Welcome to your Portal</h1>
          <p className="text-text-muted mt-2">Track your project progression and execution metrics.</p>
        </div>
      </div>

      <div className="bg-navy-secondary border border-gold-light/20 p-8 shadow-lg">
        <h3 className="text-lg font-bold font-display text-text-primary mb-6 border-b border-gold-light/20 pb-4">Execution Pipeline Status</h3>
        
        <div className="relative pt-4 pb-8">
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gold-light/20 -translate-y-1/2 z-0 hidden md:block"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4 relative z-10">
            <ProgressStep title="Discovery" status="completed" />
            <ProgressStep title="Planning" status="active" />
            <ProgressStep title="Execution" status="pending" />
            <ProgressStep title="Optimization" status="pending" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-navy-secondary border border-gold-light/20 p-6 shadow-lg">
          <h3 className="text-lg font-bold font-display text-text-primary mb-4 border-b border-gold-light/20 pb-4">Key Metrics</h3>
          <div className="space-y-4 py-6 flex flex-col items-center justify-center text-center">
            <span className="text-gold-light/50 text-3xl mb-2">📈</span>
            <p className="text-text-muted italic">KPIs will populate once execution phase begins.</p>
          </div>
        </div>

        <div className="bg-navy-secondary border border-gold-light/20 p-6 shadow-lg">
          <h3 className="text-lg font-bold font-display text-text-primary mb-4 border-b border-gold-light/20 pb-4">Recent Reports</h3>
          <div className="space-y-4 py-6 flex flex-col items-center justify-center text-center">
            <span className="text-gold-light/50 text-3xl mb-2">📄</span>
            <p className="text-text-muted italic">No reports available yet.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProgressStep({ title, status }: { title: string; status: 'completed' | 'active' | 'pending' }) {
  const isCompleted = status === 'completed';
  const isActive = status === 'active';
  
  return (
    <div className="flex flex-col items-center text-center bg-navy-secondary md:bg-transparent py-4 md:py-0 rounded-lg">
      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm z-10 
        ${isCompleted ? 'bg-gold-light text-navy-primary' : 
          isActive ? 'bg-navy-primary border-2 border-gold-light text-gold-light shadow-[0_0_15px_rgba(201,168,76,0.5)]' : 
          'bg-navy-primary border border-gold-light/30 text-gold-light/50'}`}>
        {isCompleted ? '✓' : ''}
      </div>
      <p className={`mt-4 font-bold tracking-widest uppercase text-xs 
        ${isActive ? 'text-gold-light' : isCompleted ? 'text-text-primary' : 'text-text-muted'}`}>
        {title}
      </p>
    </div>
  );
}
