export default function Dashboard() {
  return (
    <div className="animate-slideUp">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="ceramic-card p-6 border-l-4 border-indigo-500">
          <p className="text-sm font-medium text-slate-500 mb-1 uppercase tracking-wider">
            Patients Today
          </p>
          <h3 className="text-3xl font-bold text-slate-800">12</h3>
          <p className="text-xs text-green-500 font-bold mt-2">
            +20% from yesterday
          </p>
        </div>
        <div className="ceramic-card p-6 border-l-4 border-sky-500">
          <p className="text-sm font-medium text-slate-500 mb-1 uppercase tracking-wider">
            Upcoming Sessions
          </p>
          <h3 className="text-3xl font-bold text-slate-800">28</h3>
          <p className="text-xs text-slate-400 mt-2 font-medium">
            Next 48 hours
          </p>
        </div>
        <div className="ceramic-card p-6 border-l-4 border-emerald-500">
          <p className="text-sm font-medium text-slate-500 mb-1 uppercase tracking-wider">
            Est. Revenue
          </p>
          <h3 className="text-3xl font-bold text-slate-800 font-mono">
            $2,840.00
          </h3>
          <p className="text-xs text-slate-400 mt-2 font-medium">
            Current billing cycle
          </p>
        </div>
      </div>
      {/* ... You can add the rest of the dashboard widgets here later ... */}
    </div>
  );
}
