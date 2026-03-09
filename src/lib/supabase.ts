import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Create client only if credentials are available
export const supabase: SupabaseClient | null = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Helper to log configuration warning
if (!supabase && typeof window !== 'undefined') {
  console.warn(
    '⚠️  Supabase not configured. Add your credentials to .env.local:\n' +
    'NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co\n' +
    'NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key'
  );
}


// ============ PATIENTS ============
export const fetchPatients = async () => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('patients')
    .select('*')
    .order('created_at', { ascending: false });
  return { data, error };
};

export const createPatient = async (patient: { name: string; email: string; phone: string }) => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('patients')
    .insert([patient])
    .select();
  return { data, error };
};

export const updatePatient = async (id: string, updates: Record<string, unknown>) => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('patients')
    .update(updates)
    .eq('id', id)
    .select();
  return { data, error };
};

export const deletePatient = async (id: string) => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('patients')
    .delete()
    .eq('id', id);
  return { data, error };
};

// ============ APPOINTMENTS ============
export const fetchAppointments = async () => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('appointments')
    .select('*, patients(name, email, phone)')
    .order('appointment_date', { ascending: true });
  return { data, error };
};

export const createAppointment = async (appointment: {
  patient_id: string;
  appointment_date: string;
  appointment_time: string;
  service_id: string;
  therapist_id: string;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
}) => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('appointments')
    .insert([appointment])
    .select();
  return { data, error };
};

export const updateAppointment = async (id: string, updates: Record<string, unknown>) => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('appointments')
    .update(updates)
    .eq('id', id)
    .select();
  return { data, error };
};

export const deleteAppointment = async (id: string) => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('appointments')
    .delete()
    .eq('id', id);
  return { data, error };
};

// ============ SERVICES ============
export const fetchServices = async () => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .order('name', { ascending: true });
  return { data, error };
};

export const createService = async (service: {
  name: string;
  description: string;
  price: number;
  duration_minutes: number;
}) => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('services')
    .insert([service])
    .select();
  return { data, error };
};

export const updateService = async (id: string, updates: Record<string, unknown>) => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('services')
    .update(updates)
    .eq('id', id)
    .select();
  return { data, error };
};

export const deleteService = async (id: string) => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('services')
    .delete()
    .eq('id', id);
  return { data, error };
};

// ============ STAFF ============
export const fetchStaff = async () => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('staff')
    .select('*')
    .order('name', { ascending: true });
  return { data, error };
};

export const createStaff = async (staff: {
  name: string;
  email: string;
  phone: string;
  specialization: string;
  avatar_url?: string;
}) => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('staff')
    .insert([staff])
    .select();
  return { data, error };
};

export const updateStaff = async (id: string, updates: Record<string, unknown>) => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('staff')
    .update(updates)
    .eq('id', id)
    .select();
  return { data, error };
};

export const deleteStaff = async (id: string) => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('staff')
    .delete()
    .eq('id', id);
  return { data, error };
};

// ============ CLINIC SETTINGS ============
export const fetchClinicSettings = async () => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('clinic_settings')
    .select('*')
    .limit(1)
    .single();
  return { data, error };
};

export const updateClinicSettings = async (updates: Record<string, unknown>) => {
  if (!supabase) return { data: null, error: { message: 'Supabase not configured' } };
  const { data, error } = await supabase
    .from('clinic_settings')
    .update(updates)
    .eq('id', '1')
    .select()
    .single();
  return { data, error };
};
