'use client';

import { useEffect, useState } from 'react';
import { fetchClinicSettings, updateClinicSettings } from '@/lib/supabase';

interface ClinicSettings {
  opening_hours_monday_start: string;
  opening_hours_monday_end: string;
  opening_hours_tuesday_start: string;
  opening_hours_tuesday_end: string;
  opening_hours_wednesday_start: string;
  opening_hours_wednesday_end: string;
  opening_hours_thursday_start: string;
  opening_hours_thursday_end: string;
  opening_hours_friday_start: string;
  opening_hours_friday_end: string;
  opening_hours_saturday_start: string;
  opening_hours_saturday_end: string;
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function Schedule() {
  const [settings, setSettings] = useState<Partial<ClinicSettings>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadSettings = async () => {
    setLoading(true);
    const { data, error } = await fetchClinicSettings();
    if (error) {
      console.error('Error fetching settings:', error);
    } else {
      setSettings(data || {});
    }
    setLoading(false);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadSettings();
  }, []);

  const handleTimeChange = (day: string, type: 'start' | 'end', value: string) => {
    const key = `opening_hours_${day.toLowerCase()}_${type}` as keyof ClinicSettings;
    setSettings({ ...settings, [key]: value });
  };

  const handleSave = async () => {
    setSaving(true);
    const { error } = await updateClinicSettings(settings);
    if (error) {
      console.error('Error saving settings:', error);
      alert('Error saving schedule');
    } else {
      alert('Schedule saved successfully!');
    }
    setSaving(false);
  };

  return (
    <div className="view-content max-w-2xl mx-auto">
      <div className="ceramic-card p-8">
        <h3 className="text-xl font-bold mb-6">Clinic Opening Hours</h3>

        {loading ? (
          <div className="text-center text-slate-500">Loading schedule...</div>
        ) : (
          <>
            <div className="space-y-6">
              {DAYS.map((day) => {
                const startKey = `opening_hours_${day.toLowerCase()}_start` as keyof ClinicSettings;
                const endKey = `opening_hours_${day.toLowerCase()}_end` as keyof ClinicSettings;
                const startValue = settings[startKey] || '09:00';
                const endValue = settings[endKey] || '18:00';

                return (
                  <div key={day} className="flex items-center justify-between">
                    <span className="font-bold text-slate-700 w-24">{day}</span>
                    <div className="flex items-center gap-3">
                      <input
                        type="time"
                        value={startValue}
                        onChange={(e) => handleTimeChange(day, 'start', e.target.value)}
                        className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 font-mono text-sm"
                      />
                      <span className="text-slate-400">—</span>
                      <input
                        type="time"
                        value={endValue}
                        onChange={(e) => handleTimeChange(day, 'end', e.target.value)}
                        className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 font-mono text-sm"
                      />
                    </div>
                    <div className="flex items-center">
                      <div className="w-12 h-6 bg-indigo-600 rounded-full relative">
                        <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={handleSave}
              disabled={saving}
              className="w-full mt-10 bg-slate-900 text-white py-3 rounded-2xl font-bold shadow-xl hover:bg-slate-800 transition-all disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Global Schedule'}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
