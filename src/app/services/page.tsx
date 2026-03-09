'use client';

import { useEffect, useState } from 'react';
import { fetchServices } from '@/lib/supabase';

interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration_minutes: number;
}

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  const loadServices = async () => {
    setLoading(true);
    const { data, error } = await fetchServices();
    if (error) {
      console.error('Error fetching services:', error);
    } else {
      setServices(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadServices();
  }, []);

  return (
    <div className="view-content">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Clinic Services</h2>
          <p className="text-slate-500 text-sm">Define and price your treatment offerings.</p>
        </div>
        <button className="bg-sky-600 text-white px-6 py-2.5 rounded-2xl font-bold shadow-lg shadow-sky-200 hover:bg-sky-700 transition-all">
          Add Service
        </button>
      </div>

      {loading ? (
        <div className="text-center text-slate-500 py-8">Loading services...</div>
      ) : services.length === 0 ? (
        <div className="text-center text-slate-500 py-8">No services yet. Add your first service.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div key={service.id} className="ceramic-card p-6 flex flex-col group">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-slate-800 mb-1">{service.name}</h4>
              <p className="text-sm text-slate-500 flex-1 mb-6">{service.description}</p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                <span className="font-mono font-bold text-indigo-600">{service.price.toFixed(2)} RON</span>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{service.duration_minutes} MIN</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
