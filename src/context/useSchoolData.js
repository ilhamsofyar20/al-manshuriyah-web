import { createContext, useContext } from 'react';

export const SchoolDataContext = createContext(null);

export function useSchoolData() {
  const ctx = useContext(SchoolDataContext);
  if (!ctx) {
    throw new Error('useSchoolData must be used inside SchoolDataProvider');
  }
  return ctx;
}
