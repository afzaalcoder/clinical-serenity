import { MedicalRecord, ActivityLog, Symptom } from './types';

export const MEDICAL_RECORDS: MedicalRecord[] = [
  {
    id: '1',
    name: 'Amoxicillin 500mg',
    category: 'ANTIBIOTICS',
    lastUpdated: 'Oct 24, 2023, 14:22',
    status: 'Active',
    batch: '#AX-9920',
  },
  {
    id: '2',
    name: 'Type 2 Diabetes',
    category: 'CHRONIC DISEASE',
    lastUpdated: 'Oct 22, 2023, 09:15',
    status: 'Active',
    icd10: 'E11.9',
  },
  {
    id: '3',
    name: 'Lisinopril 10mg',
    category: 'ACE INHIBITORS',
    lastUpdated: 'Oct 21, 2023, 16:45',
    status: 'Low Stock',
    batch: '#LP-4431',
  },
  {
    id: '4',
    name: 'Asthma, Unspecified',
    category: 'RESPIRATORY',
    lastUpdated: 'Oct 19, 2023, 11:30',
    status: 'Active',
    icd10: 'J45.909',
  },
];

export const ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: '1',
    user: 'Admin David',
    action: 'updated dosage for',
    target: 'Amoxicillin',
    time: '5 minutes ago',
  },
  {
    id: '2',
    user: 'System Kernel',
    action: 'initiated automated backup',
    target: 'Core Services',
    time: '1 hour ago',
  },
  {
    id: '3',
    user: 'E. Laurent',
    action: 'deleted deprecated record',
    target: 'ICD-9-V12',
    time: '4 hours ago',
  },
];

export const SYMPTOMS: Symptom[] = [
  { id: '1', name: 'Fever or Chills', category: 'General' },
  { id: '2', name: 'Fatigue & Exhaustion', category: 'General' },
  { id: '3', name: 'Muscle Aches', category: 'General' },
  { id: '4', name: 'Dry Cough', category: 'Respiratory' },
  { id: '5', name: 'Shortness of Breath', category: 'Respiratory' },
  { id: '6', name: 'Sore Throat', category: 'Respiratory' },
  { id: '7', name: 'Severe Headache', category: 'Neurological' },
  { id: '8', name: 'Dizziness', category: 'Neurological' },
  { id: '9', name: 'Loss of Taste/Smell', category: 'Neurological' },
];
