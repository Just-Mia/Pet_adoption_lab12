import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { STORAGE_KEYS } from '../../../shared/config';

interface ApplicantState {
  name: string;
  email: string | null;
  setApplicant: (name: string, email: string) => void;
}

export const useApplicantStore = create<ApplicantState>()(
  persist(
    (set) => ({
      name: '',
      email: null,
      setApplicant: (name, email) => set({ name, email: email.toLowerCase() }),
    }),
    {
      name: STORAGE_KEYS.applicant,
      partialize: (state) => ({ name: state.name, email: state.email }),
    },
  ),
);
