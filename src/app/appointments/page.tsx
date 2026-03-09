'use client';

import { useEffect, useState } from 'react';
import { fetchAppointments } from '@/lib/supabase';

interface Appointment {
  id: string;
  appointment_date: string;
  appointment_time: string;
  status: string;
  patients: { name: string; email: string; phone: string };
}

export default function Appointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  const loadAppointments = async () => {
    setLoading(true);
    const { data, error } = await fetchAppointments();
    if (error) {
      console.error('Error fetching appointments:', error);
    } else {
      setAppointments(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadAppointments();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-indigo-100 text-indigo-700';
      case 'pending':
        return 'bg-orange-50 text-orange-600';
      case 'cancelled':
        return 'bg-red-100 text-red-700';
      case 'completed':
        return 'bg-emerald-100 text-emerald-700';
      default:
        return 'bg-slate-100 text-slate-500';
    }
  };

  return (
    <div className="view-content">
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2 p-1 bg-white rounded-xl border border-slate-200">
          <button className="px-4 py-1.5 rounded-lg text-sm font-medium bg-slate-900 text-white">
            Week
          </button>
          <button className="px-4 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
            Month
          </button>
          <button className="px-4 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
            List
          </button>
        </div>
        <button className="bg-indigo-600 text-white px-6 py-2.5 rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Book Slot
        </button>
      </div>

      <div className="ceramic-card overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-500">Loading appointments...</div>
        ) : appointments.length === 0 ? (
          <div className="p-8 text-center text-slate-500">No appointments scheduled yet.</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="p-5 text-xs font-bold uppercase text-slate-400">Patient</th>
                <th className="p-5 text-xs font-bold uppercase text-slate-400">Date & Time</th>
                <th className="p-5 text-xs font-bold uppercase text-slate-400">Contact</th>
                <th className="p-5 text-xs font-bold uppercase text-slate-400">Status</th>
                <th className="p-5 text-xs font-bold uppercase text-slate-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {appointments.map((apt) => (
                <tr key={apt.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-5">
                    <p className="font-bold text-slate-800">{apt.patients?.name || 'Unknown'}</p>
                  </td>
                  <td className="p-5">
                    <p className="text-sm font-medium">{apt.appointment_date} at {apt.appointment_time}</p>
                  </td>
                  <td className="p-5">
                    <p className="text-xs text-slate-500">{apt.patients?.phone || 'N/A'}</p>
                  </td>
                  <td className="p-5">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${getStatusColor(apt.status)}`}>
                      {apt.status}
                    </span>
                  </td>
                  <td className="p-5 text-right">
                    <button className="p-2 hover:bg-white rounded-lg transition-all text-slate-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
