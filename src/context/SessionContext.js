import React, { createContext, useContext, useMemo, useState } from 'react';

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [user, setUser] = useState({ name: 'Студент', avatarUri: null });

  const value = useMemo(() => {
    return {
      user,
      isAuthenticated: Boolean(user),
      login(defaultName = 'Студент', avatarUri = null) {
        setUser({ name: defaultName, avatarUri: avatarUri ?? null });
      },
      setDisplayName(nextName) {
        const name = String(nextName ?? '').trim();
        if (!name) return;

        setUser((prev) => ({ ...(prev ?? {}), name }));
      },
      setAvatarUri(nextUri) {
        const avatarUri = String(nextUri ?? '').trim();
        if (!avatarUri) return;

        setUser((prev) => ({ ...(prev ?? {}), avatarUri }));
      },
      resetAvatar() {
        setUser((prev) => ({ ...(prev ?? {}), avatarUri: null }));
      },
      logout() {
        setUser(null);
      },
    };
  }, [user]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error('useSession must be used within SessionProvider');
  }
  return ctx;
}
