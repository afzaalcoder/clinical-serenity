import React, { createContext, useContext, useState, useEffect } from 'react';
import { MedicalRecord } from '../types';
import { MEDICAL_RECORDS as INITIAL_RECORDS } from '../constants';

interface GlobalState {
  user: { email: string; role: string; uid: string } | null;
  records: MedicalRecord[];
  loading: boolean;
  setUser: (user: { email: string; role: string; uid: string } | null) => void;
  addRecord: (record: Omit<MedicalRecord, 'id'>) => Promise<void>;
  updateRecord: (id: string, record: Partial<MedicalRecord>) => Promise<void>;
  deleteRecord: (id: string) => Promise<void>;
  logout: () => Promise<void>;
}

const GlobalStateContext = createContext<GlobalState | undefined>(undefined);

export function GlobalStateProvider({ children }: { children: React.ReactNode }) {
  const [user, setUserState] = useState<{ email: string; role: string; uid: string } | null>(() => {
    const savedUser = localStorage.getItem('cs_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  
  const [records, setRecords] = useState<MedicalRecord[]>(() => {
    const savedRecords = localStorage.getItem('cs_records');
    return savedRecords ? JSON.parse(savedRecords) : INITIAL_RECORDS;
  });
  
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      localStorage.setItem('cs_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('cs_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('cs_records', JSON.stringify(records));
  }, [records]);

  const setUser = (user: { email: string; role: string; uid: string } | null) => setUserState(user);

  const addRecord = async (record: Omit<MedicalRecord, 'id'>) => {
    const newRecord: MedicalRecord = {
      ...record,
      id: Math.random().toString(36).substr(2, 9),
    };
    setRecords(prev => [newRecord, ...prev]);
  };

  const updateRecord = async (id: string, updatedFields: Partial<MedicalRecord>) => {
    setRecords(prev => prev.map(r => r.id === id ? { ...r, ...updatedFields } : r));
  };

  const deleteRecord = async (id: string) => {
    setRecords(prev => prev.filter(r => r.id !== id));
  };

  const logout = async () => {
    setUserState(null);
    localStorage.removeItem('cs_user');
  };

  return (
    <GlobalStateContext.Provider value={{ 
      user, 
      records, 
      loading, 
      setUser, 
      addRecord, 
      updateRecord, 
      deleteRecord, 
      logout
    }}>
      {children}
    </GlobalStateContext.Provider>
  );
}

export function useGlobalState() {
  const context = useContext(GlobalStateContext);
  if (context === undefined) {
    throw new Error('useGlobalState must be used within a GlobalStateProvider');
  }
  return context;
}
