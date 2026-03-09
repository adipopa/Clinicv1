'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { fetchStaff } from '@/lib/supabase';

interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialization: string;
  avatar_url: string;
}

export default function Staff() {
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [loading, setLoading] = useState(true);

  const loadStaff = async () => {
    setLoading(true);
    const { data, error } = await fetchStaff();
    if (error) {
      console.error('Error fetching staff:', error);
    } else {
      setStaff(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadStaff();
  }, []);

  return (
    <div className="view-content">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Clinical Staff</h2>
        <button className="bg-slate-900 text-white px-6 py-2.5 rounded-2xl font-bold">
          Add Therapist
        </button>
      </div>

      {loading ? (
        <div className="text-center text-slate-500 py-8">Loading staff...</div>
      ) : staff.length === 0 ? (
        <div className="text-center text-slate-500 py-8">No staff members added yet.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {staff.map((member) => (
            <div key={member.id} className="ceramic-card p-6 text-center">
              {member.avatar_url ? (
                <Image
                  src={member.avatar_url}
                  width={80}
                  height={80}
                  className="rounded-2xl border-2 border-indigo-100 object-cover"
                  alt={member.name}
                />
              ) : (
                <div className="w-20 h-20 rounded-2xl mx-auto mb-4 border-2 border-indigo-100 bg-indigo-50 flex items-center justify-center">
                  <span className="text-2xl font-bold text-indigo-600">
                    {member.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </span>
                </div>
              )}
              <h4 className="font-bold text-slate-800">{member.name}</h4>
              <p className="text-xs text-indigo-600 font-bold uppercase tracking-wider mb-4">{member.specialization}</p>
              <div className="flex flex-col gap-2">
                <p className="text-xs text-slate-500">{member.email || 'N/A'}</p>
                <p className="text-xs text-slate-500">{member.phone || 'N/A'}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
