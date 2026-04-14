export interface MedicalRecord {
  id: string;
  name: string;
  category: string;
  lastUpdated: string;
  status: 'Active' | 'Low Stock' | 'Critical';
  batch?: string;
  icd10?: string;
}

export interface ActivityLog {
  id: string;
  user: string;
  action: string;
  target: string;
  time: string;
  avatar?: string;
}

export interface Symptom {
  id: string;
  name: string;
  category: 'General' | 'Respiratory' | 'Neurological' | 'Other';
}

export interface DiagnosisResult {
  id: string;
  name: string;
  correlation: number;
  tags: string[];
}
