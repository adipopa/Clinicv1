'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { fetchClinicSettings, updateClinicSettings } from '@/lib/supabase';

interface ClinicSettings {
  clinic_name: string;
  clinic_email: string;
  clinic_phone: string;
  clinic_address: string;
  clinic_logo_url: string;
}

export default function Settings() {
  const [settings, setSettings] = useState<Partial<ClinicSettings>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('general');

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

  const handleInputChange = (field: keyof ClinicSettings, value: string) => {
    setSettings({ ...settings, [field]: value });
  };

  const handleSave = async () => {
    setSaving(true);
    const { error } = await updateClinicSettings(settings);
    if (error) {
      console.error('Error saving settings:', error);
      alert('Error saving settings');
    } else {
      alert('Settings saved successfully!');
    }
    setSaving(false);
  };

  if (loading) {
    return <div className="text-center text-slate-500 py-8">Loading settings...</div>;
  }

  return (
    <div className="view-content max-w-4xl mx-auto grid grid-cols-3 gap-8">
      {/* Settings Tabs */}
      <div className="col-span-1 space-y-2">
        <button
          onClick={() => setActiveTab('general')}
          className={`w-full text-left px-4 py-2 rounded-xl font-bold text-sm transition-all ${
            activeTab === 'general' ? 'bg-white border border-slate-200' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          General Profile
        </button>
        <button
          onClick={() => setActiveTab('notifications')}
          className={`w-full text-left px-4 py-2 rounded-xl font-bold text-sm transition-all ${
            activeTab === 'notifications' ? 'bg-white border border-slate-200' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          Notifications
        </button>
        <button
          onClick={() => setActiveTab('integrations')}
          className={`w-full text-left px-4 py-2 rounded-xl font-bold text-sm transition-all ${
            activeTab === 'integrations' ? 'bg-white border border-slate-200' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          Integrations
        </button>
        <button
          onClick={() => setActiveTab('billing')}
          className={`w-full text-left px-4 py-2 rounded-xl font-bold text-sm transition-all ${
            activeTab === 'billing' ? 'bg-white border border-slate-200' : 'text-slate-500 hover:bg-slate-50'
          }`}
        >
          Billing
        </button>
      </div>

      {/* Settings Content */}
      <div className="col-span-2 ceramic-card p-8">
        {activeTab === 'general' && (
          <>
            <div className="mb-8">
              <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Clinic Logo</label>
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-slate-100 rounded-2xl border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400">
                  {settings.clinic_logo_url ? (
                    <Image src={settings.clinic_logo_url} alt="Logo" width={80} height={80} className="rounded-lg" />
                  ) : (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                  )}
                </div>
                <button className="text-sm font-bold text-indigo-600">Replace Image</button>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Clinic Name</label>
                <input
                  type="text"
                  value={settings.clinic_name || ''}
                  onChange={(e) => handleInputChange('clinic_name', e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Primary Email</label>
                <input
                  type="email"
                  value={settings.clinic_email || ''}
                  onChange={(e) => handleInputChange('clinic_email', e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Phone</label>
                <input
                  type="tel"
                  value={settings.clinic_phone || ''}
                  onChange={(e) => handleInputChange('clinic_phone', e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-400 mb-2">Address</label>
                <textarea
                  value={settings.clinic_address || ''}
                  onChange={(e) => handleInputChange('clinic_address', e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
                  rows={3}
                />
              </div>
            </div>

            <button
              onClick={handleSave}
              disabled={saving}
              className="w-full mt-6 bg-indigo-600 text-white py-3 rounded-2xl font-bold shadow-lg hover:bg-indigo-700 transition-all disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </>
        )}

        {activeTab === 'notifications' && (
          <div className="space-y-4">
            <p className="text-slate-600 mb-4">Configure when and how you receive notifications.</p>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div>
                <p className="font-bold text-slate-800">Appointment Reminders</p>
                <p className="text-xs text-slate-500">Send reminders 24 hours before appointments</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4" />
            </div>
            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div>
                <p className="font-bold text-slate-800">No-Show Alerts</p>
                <p className="text-xs text-slate-500">Alert me when a patient misses an appointment</p>
              </div>
              <input type="checkbox" defaultChecked className="w-4 h-4" />
            </div>
          </div>
        )}

        {activeTab === 'integrations' && (
          <div className="space-y-4">
            <p className="text-slate-600 mb-4">Connect external services to enhance ClinicFlow.</p>
            <div className="p-4 bg-white border border-slate-200 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-slate-800">Google Calendar</p>
                  <p className="text-xs text-slate-500">Sync appointments with Google Calendar</p>
                </div>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">Connected</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'billing' && (
          <div className="space-y-4">
            <p className="text-slate-600 mb-4">Manage your subscription plan.</p>
            <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
              <p className="font-bold text-indigo-900">Current Plan: Pro</p>
              <p className="text-xs text-indigo-700">99 RON / month</p>
              <button className="mt-2 text-sm font-bold text-indigo-600 hover:underline">Upgrade Plan</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
