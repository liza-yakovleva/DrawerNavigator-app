import React, { createContext, useContext, useMemo, useState } from 'react';

const UiPreferencesContext = createContext(null);

export function UiPreferencesProvider({ children }) {
  const [compactLayout, setCompactLayout] = useState(false);

  const value = useMemo(() => {
    return {
      compactLayout,
      setCompactLayout,
      density: compactLayout ? 'compact' : 'comfortable',
    };
  }, [compactLayout]);

  return <UiPreferencesContext.Provider value={value}>{children}</UiPreferencesContext.Provider>;
}

export function useUiPreferences() {
  const ctx = useContext(UiPreferencesContext);
  if (!ctx) {
    throw new Error('useUiPreferences must be used within UiPreferencesProvider');
  }
  return ctx;
}
