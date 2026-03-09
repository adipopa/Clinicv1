-- SQL Schema for ClinicFlow
-- Paste this entire script into your Supabase SQL Editor (https://app.supabase.com/project/[PROJECT_ID]/sql/new)
-- This will create all necessary tables and structure

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============ PATIENTS TABLE ============
CREATE TABLE patients (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  date_of_birth DATE,
  notes TEXT,
  status VARCHAR(50) DEFAULT 'active', -- active, inactive, archived
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============ SERVICES TABLE ============
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  duration_minutes INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============ STAFF TABLE ============
CREATE TABLE staff (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(20),
  specialization VARCHAR(255),
  avatar_url VARCHAR(500),
  status VARCHAR(50) DEFAULT 'active', -- active, inactive
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============ APPOINTMENTS TABLE ============
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_id UUID NOT NULL,
  service_id UUID NOT NULL,
  therapist_id UUID NOT NULL,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  status VARCHAR(50) DEFAULT 'confirmed', -- confirmed, pending, cancelled, completed
  notes TEXT,
  reminder_sent BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE SET NULL,
  FOREIGN KEY (therapist_id) REFERENCES staff(id) ON DELETE SET NULL
);

-- ============ CLINIC SETTINGS TABLE ============
CREATE TABLE clinic_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clinic_name VARCHAR(255) DEFAULT 'ClinicFlow Demo',
  clinic_logo_url VARCHAR(500),
  clinic_email VARCHAR(255),
  clinic_phone VARCHAR(20),
  clinic_address TEXT,
  opening_hours_monday_start TIME DEFAULT '09:00',
  opening_hours_monday_end TIME DEFAULT '18:00',
  opening_hours_tuesday_start TIME DEFAULT '09:00',
  opening_hours_tuesday_end TIME DEFAULT '18:00',
  opening_hours_wednesday_start TIME DEFAULT '09:00',
  opening_hours_wednesday_end TIME DEFAULT '18:00',
  opening_hours_thursday_start TIME DEFAULT '09:00',
  opening_hours_thursday_end TIME DEFAULT '18:00',
  opening_hours_friday_start TIME DEFAULT '09:00',
  opening_hours_friday_end TIME DEFAULT '18:00',
  opening_hours_saturday_start TIME,
  opening_hours_saturday_end TIME,
  opening_hours_sunday_start TIME,
  opening_hours_sunday_end TIME,
  break_time_start TIME DEFAULT '12:00',
  break_time_end TIME DEFAULT '13:00',
  currency VARCHAR(3) DEFAULT 'RON',
  timezone VARCHAR(50) DEFAULT 'Europe/Bucharest',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ============ VISIT HISTORY TABLE (for patient records) ============
CREATE TABLE visit_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  appointment_id UUID NOT NULL,
  patient_id UUID NOT NULL,
  therapist_id UUID NOT NULL,
  service_id UUID NOT NULL,
  notes TEXT,
  treatment_outcome VARCHAR(255),
  follow_up_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE CASCADE,
  FOREIGN KEY (patient_id) REFERENCES patients(id) ON DELETE CASCADE,
  FOREIGN KEY (therapist_id) REFERENCES staff(id) ON DELETE SET NULL,
  FOREIGN KEY (service_id) REFERENCES services(id) ON DELETE SET NULL
);

-- ============ INDEXES ============
CREATE INDEX idx_appointments_patient_id ON appointments(patient_id);
CREATE INDEX idx_appointments_therapist_id ON appointments(therapist_id);
CREATE INDEX idx_appointments_service_id ON appointments(service_id);
CREATE INDEX idx_appointments_date ON appointments(appointment_date);
CREATE INDEX idx_visit_history_patient_id ON visit_history(patient_id);
CREATE INDEX idx_visit_history_appointment_id ON visit_history(appointment_id);

-- ============ INITIAL DATA ============
-- Insert default clinic settings
INSERT INTO clinic_settings (id, clinic_name)
VALUES ('550e8400-e29b-41d4-a716-446655440000', 'ClinicFlow Demo') 
ON CONFLICT DO NOTHING;

-- Insert sample services
INSERT INTO services (name, description, price, duration_minutes) VALUES
('Physiotherapy Session', 'Advanced manual techniques for musculoskeletal recovery', 120.00, 45),
('Initial Evaluation', 'Comprehensive clinical intake and assessment plan', 180.00, 60),
('Psychology Session', 'One-on-one cognitive behavioral therapy session', 150.00, 50)
ON CONFLICT DO NOTHING;

-- Insert sample staff
INSERT INTO staff (name, email, phone, specialization, avatar_url) VALUES
('Dr. Aris V.', 'aris@clinic.com', '+40 (123) 456-7890', 'Senior Physiotherapist', 'https://i.pravatar.cc/100?u=doc1'),
('Dr. Elena G.', 'elena@clinic.com', '+40 (123) 456-7891', 'Clinical Psychologist', 'https://i.pravatar.cc/100?u=doc2')
ON CONFLICT DO NOTHING;

-- ============ ROW LEVEL SECURITY (RLS) ============
-- Enable RLS for all tables
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE clinic_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE visit_history ENABLE ROW LEVEL SECURITY;

-- For MVP: Allow all authenticated users to access all data
-- In production, implement stricter policies per clinic/user role
CREATE POLICY "Enable read access for all authenticated users" ON patients
  FOR SELECT USING (TRUE);

CREATE POLICY "Enable insert access for all authenticated users" ON patients
  FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "Enable update access for all authenticated users" ON patients
  FOR UPDATE USING (TRUE);

CREATE POLICY "Enable delete access for all authenticated users" ON patients
  FOR DELETE USING (TRUE);

CREATE POLICY "Enable read access for all authenticated users" ON appointments
  FOR SELECT USING (TRUE);

CREATE POLICY "Enable insert access for all authenticated users" ON appointments
  FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "Enable update access for all authenticated users" ON appointments
  FOR UPDATE USING (TRUE);

CREATE POLICY "Enable delete access for all authenticated users" ON appointments
  FOR DELETE USING (TRUE);

CREATE POLICY "Enable read access for services" ON services
  FOR SELECT USING (TRUE);

CREATE POLICY "Enable read access for staff" ON staff
  FOR SELECT USING (TRUE);

CREATE POLICY "Enable read access for clinic_settings" ON clinic_settings
  FOR SELECT USING (TRUE);

CREATE POLICY "Enable read access for visit_history" ON visit_history
  FOR SELECT USING (TRUE);
