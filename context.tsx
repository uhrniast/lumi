import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { AppState, Subject, Note, AppSettings, ACCENT_GRADIENTS } from './types';
import { loadState, saveState, generateId, countWords } from './store';

interface AppContextType {
  state: AppState;
  addSubject: (data: Omit<Subject, 'id' | 'createdAt' | 'updatedAt' | 'gradient'>) => Subject;
  updateSubject: (id: string, data: Partial<Subject>) => void;
  deleteSubject: (id: string) => void;
  addNote: (data: Omit<Note, 'id' | 'createdAt' | 'updatedAt' | 'wordCount'>) => Note;
  updateNote: (id: string, data: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  updateSettings: (data: Partial<AppSettings>) => void;
  restoreState: (newState: AppState) => void;
  toast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  toastMessage: { msg: string; type: string } | null;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadState());
  const [toastMessage, setToastMessage] = useState<{ msg: string; type: string } | null>(null);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const toast = useCallback((msg: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToastMessage({ msg, type });
    setTimeout(() => setToastMessage(null), 2800);
  }, []);

  const addSubject = useCallback((data: Omit<Subject, 'id' | 'createdAt' | 'updatedAt' | 'gradient'>): Subject => {
    const subject: Subject = {
      ...data,
      id: generateId(),
      gradient: ACCENT_GRADIENTS[data.color],
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setState(s => ({ ...s, subjects: [...s.subjects, subject] }));
    return subject;
  }, []);

  const updateSubject = useCallback((id: string, data: Partial<Subject>) => {
    setState(s => ({
      ...s,
      subjects: s.subjects.map(sub =>
        sub.id === id ? { ...sub, ...data, updatedAt: Date.now() } : sub
      ),
    }));
  }, []);

  const deleteSubject = useCallback((id: string) => {
    setState(s => ({
      ...s,
      subjects: s.subjects.filter(sub => sub.id !== id),
      notes: s.notes.filter(n => n.subjectId !== id),
    }));
  }, []);

  const addNote = useCallback((data: Omit<Note, 'id' | 'createdAt' | 'updatedAt' | 'wordCount'>): Note => {
    const note: Note = {
      ...data,
      id: generateId(),
      wordCount: countWords(data.content),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setState(s => ({ ...s, notes: [...s.notes, note] }));
    return note;
  }, []);

  const updateNote = useCallback((id: string, data: Partial<Note>) => {
    setState(s => ({
      ...s,
      notes: s.notes.map(n =>
        n.id === id
          ? {
              ...n,
              ...data,
              wordCount: data.content !== undefined ? countWords(data.content) : n.wordCount,
              updatedAt: Date.now(),
            }
          : n
      ),
    }));
  }, []);

  const deleteNote = useCallback((id: string) => {
    setState(s => ({ ...s, notes: s.notes.filter(n => n.id !== id) }));
  }, []);

  const updateSettings = useCallback((data: Partial<AppSettings>) => {
    setState(s => ({ ...s, settings: { ...s.settings, ...data } }));
  }, []);

  const restoreState = useCallback((newState: AppState) => {
    setState(newState);
  }, []);

  return (
    <AppContext.Provider value={{
      state, addSubject, updateSubject, deleteSubject,
      addNote, updateNote, deleteNote,
      updateSettings, restoreState,
      toast, toastMessage,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
