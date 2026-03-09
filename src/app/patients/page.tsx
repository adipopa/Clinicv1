'use client';

import { useEffect, useState } from 'react';
import { fetchPatients } from '@/lib/supabase';

interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: string;
  created_at: string;
}

export default function Patients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);

  const loadPatients = async () => {
    setLoading(true);
    const { data, error } = await fetchPatients();
    if (error) {
      console.error('Error fetching patients:', error);
    } else {
      setPatients(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadPatients();
  }, []);

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase();
  };

  const getAvatarColor = (index: number) => {
    const colors = [
      'bg-indigo-100 text-indigo-600',
      'bg-emerald-100 text-emerald-600',
      'bg-sky-100 text-sky-600',
      'bg-rose-100 text-rose-600',
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="view-content">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Patient Directory</h2>
        <button className="bg-slate-900 text-white px-6 py-2.5 rounded-2xl font-bold shadow-lg hover:bg-slate-800 transition-all">
          Add New Patient
        </button>
      </div>

      <div className="ceramic-card overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-500">Loading patients...</div>
        ) : patients.length === 0 ? (
          <div className="p-8 text-center text-slate-500">No patients yet. Add your first patient to get started.</div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="p-5 text-xs font-bold uppercase text-slate-400">Name</th>
                <th className="p-5 text-xs font-bold uppercase text-slate-400">Email</th>
                <th className="p-5 text-xs font-bold uppercase text-slate-400">Phone</th>
                <th className="p-5 text-xs font-bold uppercase text-slate-400">Status</th>
                <th className="p-5 text-xs font-bold uppercase text-slate-400">Joined</th>
                <th className="p-5 text-xs font-bold uppercase text-slate-400"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {patients.map((patient, idx) => (
                <tr key={patient.id} className="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                  <td className="p-5">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${getAvatarColor(idx)}`}>
                        {getInitials(patient.name)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800">{patient.name}</p>
                        <p className="text-xs text-slate-500">ID: #{patient.id.slice(0, 6)}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-5">
                    <p className="text-sm font-medium">{patient.email || 'N/A'}</p>
                  </td>
                  <td className="p-5">
                    <p className="text-sm font-medium">{patient.phone || 'N/A'}</p>
                  </td>
                  <td className="p-5">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                      patient.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {patient.status}
                    </span>
                  </td>
                  <td className="p-5">
                    <p className="text-sm text-slate-500">{new Date(patient.created_at).toLocaleDateString()}</p>
                  </td>
                  <td className="p-5 text-right">
                    <button className="opacity-0 group-hover:opacity-100 p-2 hover:bg-white rounded-lg transition-all text-slate-400">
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
